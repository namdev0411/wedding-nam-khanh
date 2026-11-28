"use client";

import { FormEvent, useEffect, useState } from "react";
import { rsvpOptions, site, type RsvpValue } from "@/config";

type Note = {
  id: number;
  name: string;
  message: string;
  rsvp: RsvpValue;
  created_at: string;
};

const rsvpLabel: Record<RsvpValue, string> = {
  yes: "Có mặt",
  maybe: "Chưa chắc",
  wish: "Lời chúc",
};

export function Guestbook() {
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [preview, setPreview] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rsvp, setRsvp] = useState<RsvpValue>("wish");
  const [pending, setPending] = useState(false);
  const [ok, setOk] = useState("");
  const [err, setErr] = useState("");
  const [fieldErr, setFieldErr] = useState<{ name?: string; message?: string }>({});

  async function load() {
    try {
      setLoadError(false);
      const res = await fetch("/api/guestbook", { cache: "no-store" });
      if (!res.ok) throw new Error("bad");
      const data = (await res.json()) as { notes: Note[]; preview?: boolean };
      setNotes(data.notes);
      setPreview(Boolean(data.preview));
    } catch {
      setLoadError(true);
      setNotes([]);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setOk("");
    setErr("");
    const next: { name?: string; message?: string } = {};
    const n = name.trim();
    const m = message.trim();
    if (n.length < 1 || n.length > 40) next.name = "Tên từ 1 đến 40 chữ.";
    if (m.length < 2 || m.length > 280) next.message = "Lời chúc từ 2 đến 280 chữ.";
    setFieldErr(next);
    if (next.name || next.message) return;

    setPending(true);
    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: n, message: m, rsvp }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErr(
          data.error === "rate"
            ? "Gửi hơi nhanh. Chờ một lát nhé."
            : "Gửi chưa được. Thử lại giúp mình.",
        );
        return;
      }
      setOk("Cảm ơn bạn. Chúng mình giữ lời này.");
      setName("");
      setMessage("");
      setRsvp("wish");
      await load();
    } catch {
      setErr("Mạng đang lạ. Thử lại giúp mình nhé.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="book" id="chuc">
      <p className="kicker">Sổ lưu bút</p>
      <h2 className="lede">{site.guestbookTitle}</h2>
      <p className="muted" style={{ marginTop: 8 }}>
        {site.guestbookLead}
      </p>
      {preview ? (
        <p className="muted" style={{ fontSize: "0.88rem" }}>
          Bản xem trước: lời chúc lưu trên máy này — dữ liệu mẫu. Khi trang lên mạng, sổ sẽ giữ thật.
        </p>
      ) : null}

      <form className="form" onSubmit={onSubmit} noValidate>
        <label>
          Tên bạn
          <input
            name="name"
            autoComplete="name"
            maxLength={40}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tên, biệt danh cũng được"
          />
          {fieldErr.name ? <span className="field-error">{fieldErr.name}</span> : null}
        </label>
        <label>
          Lời chúc
          <textarea
            name="message"
            maxLength={280}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Viết ngắn cũng quý."
          />
          {fieldErr.message ? <span className="field-error">{fieldErr.message}</span> : null}
        </label>
        <div>
          <p className="kicker" style={{ marginBottom: 10 }}>
            {site.rsvpPrompt}
          </p>
          <div className="rsvp" role="group" aria-label={site.rsvpPrompt}>
            {rsvpOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={rsvp === opt.value ? "is-on" : ""}
                onClick={() => setRsvp(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        {ok ? <p className="banner ok">{ok}</p> : null}
        {err ? <p className="banner err">{err}</p> : null}
        <button className="submit" type="submit" disabled={pending}>
          {pending ? "Đang gửi…" : "Gửi lời"}
        </button>
      </form>

      {notes === null ? (
        <p className="empty">Đang mở sổ…</p>
      ) : loadError ? (
        <div className="empty">
          <p>Sổ chưa mở được.</p>
          <button className="submit" type="button" onClick={() => void load()}>
            Thử lại
          </button>
        </div>
      ) : notes.length === 0 ? (
        <p className="empty">Chưa có lời chúc. Bạn là người đầu tiên.</p>
      ) : (
        <div className="notes" aria-live="polite">
          {notes.map((note) => (
            <article className="note" key={note.id}>
              <div className="note-meta">
                <span>{note.name}</span>
                <span>{rsvpLabel[note.rsvp] ?? "Lời chúc"}</span>
              </div>
              <p>{note.message}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
