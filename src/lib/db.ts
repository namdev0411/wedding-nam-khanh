import { readdir, readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
const onVercel = Boolean(process.env.VERCEL);
let pool: pg.Pool | undefined;
let local: Promise<PGlite> | undefined;

type MemoryNote = {
  id: number;
  name: string;
  message: string;
  rsvp: string;
  created_at: string;
};

let memoryNotes: MemoryNote[] = [];
let memoryId = 1;

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  if (databaseUrl !== "") {
    pool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    return (await pool.query(text, params)).rows as T[];
  }
  // PGlite WASM is unreliable in Vercel serverless; keep it for local/dev.
  if (onVercel) {
    return memorySql<T>(text, params);
  }
  try {
    local ??= startLocal().catch((error: unknown) => {
      local = undefined;
      throw error;
    });
    return (await (await local).query<T>(text, params)).rows;
  } catch {
    return memorySql<T>(text, params);
  }
}

function memorySql<T>(text: string, params: unknown[]): T[] {
  const q = text.trim().toLowerCase();
  if (q.startsWith("insert")) {
    const note: MemoryNote = {
      id: memoryId++,
      name: String(params[0] ?? ""),
      message: String(params[1] ?? ""),
      rsvp: String(params[2] ?? "wish"),
      created_at: new Date().toISOString(),
    };
    memoryNotes.unshift(note);
    memoryNotes = memoryNotes.slice(0, 50);
    return [{ id: note.id }] as T[];
  }
  return memoryNotes.slice(0, 50) as T[];
}

async function startLocal(): Promise<PGlite> {
  const db = new PGlite();
  const files = (await readdir("migrations").catch(() => []))
    .filter((f) => f.endsWith(".sql"))
    .sort();
  for (const file of files) {
    await db.exec(await readFile(`migrations/${file}`, "utf8"));
  }
  return db;
}
