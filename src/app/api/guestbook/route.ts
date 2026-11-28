import { NextResponse } from "next/server";
import { rsvpOptions, type RsvpValue } from "@/config";
import { sql } from "@/lib/db";

const allowed = new Set(rsvpOptions.map((o) => o.value));
const hits = new Map<string, number[]>();

function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "local";
  return req.headers.get("x-real-ip") || "local";
}

function addHost(hosts: Set<string>, raw: string | null) {
  if (!raw) return;
  const host = raw.split(",")[0]?.trim().toLowerCase();
  if (!host) return;
  hosts.add(host);
  const hostname = host.replace(/:\d+$/, "");
  const port = host.match(/:(\d+)$/)?.[1];
  const withPort = (name: string) => (port ? `${name}:${port}` : name);
  if (hostname === "127.0.0.1" || hostname === "::1" || hostname === "[::1]") {
    hosts.add(withPort("localhost"));
  }
  if (hostname === "localhost") {
    hosts.add(withPort("127.0.0.1"));
  }
}

function requestHosts(req: Request) {
  const hosts = new Set<string>();
  addHost(hosts, new URL(req.url).host);
  addHost(hosts, req.headers.get("host"));
  addHost(hosts, req.headers.get("x-forwarded-host"));
  return hosts;
}

function sameOrigin(req: Request) {
  const allowedHosts = requestHosts(req);
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      return allowedHosts.has(new URL(origin).host.toLowerCase());
    } catch {
      return false;
    }
  }
  const referer = req.headers.get("referer");
  if (!referer) return true;
  try {
    return allowedHosts.has(new URL(referer).host.toLowerCase());
  } catch {
    return false;
  }
}

function limited(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const prev = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (prev.length >= 5) {
    hits.set(ip, prev);
    return true;
  }
  prev.push(now);
  hits.set(ip, prev);
  return false;
}

export async function GET() {
  const notes = await sql<{
    id: number;
    name: string;
    message: string;
    rsvp: RsvpValue;
    created_at: string;
  }>(
    "select id, name, message, rsvp, created_at from guestbook order by created_at desc limit 50",
  );
  return NextResponse.json({
    notes,
    preview: process.env.DATABASE_URL?.trim() ? false : true,
  });
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "origin" }, { status: 403 });
  }
  const ip = clientIp(req);
  if (limited(ip)) {
    return NextResponse.json({ error: "rate" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const rec = body as Record<string, unknown>;
  const name = typeof rec.name === "string" ? rec.name.trim() : "";
  const message = typeof rec.message === "string" ? rec.message.trim() : "";
  const rsvp = typeof rec.rsvp === "string" ? rec.rsvp : "";
  if (name.length < 1 || name.length > 40 || message.length < 2 || message.length > 280) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (!allowed.has(rsvp as RsvpValue)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const rows = await sql<{ id: number }>(
    "insert into guestbook (name, message, rsvp) values ($1, $2, $3) returning id",
    [name, message, rsvp],
  );
  return NextResponse.json({ ok: true, id: rows[0]?.id }, { status: 201 });
}
