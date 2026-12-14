"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { finishRoleplay, sendLine } from "@/app/actions/app";

type Line = { who: string; text: string };
const codes: Record<string, string> = { English: "en-US", Spanish: "es-ES", French: "fr-FR", German: "de-DE", Portuguese: "pt-BR", Italian: "it-IT", Dutch: "nl-NL", Hindi: "hi-IN", Japanese: "ja-JP", Arabic: "ar-SA" };

export default function Roleplay({ id, initial, language }: { id: string; initial: Line[]; language: string }) {
  const [lines, setLines] = useState(initial), [draft, setDraft] = useState(""), [busy, setBusy] = useState(""), [error, setError] = useState(""), [speak, setSpeak] = useState(false), [listening, setListening] = useState(false);
  const end = useRef<HTMLDivElement>(null), router = useRouter();
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [lines]);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const message = draft.trim(); if (!message || busy) return;
    setBusy("reply"); setError(""); setLines((l) => [...l, { who: "You", text: message }]); setDraft("");
    const r: { reply?: string; error?: string } = await sendLine(id, message).catch(() => ({ error: "Connection lost. Please try again." }));
    if (!r.reply) { setError(r.error ?? "No reply."); setLines((l) => l.slice(0, -1)); setDraft(message); }
    else {
      setLines((l) => [...l, { who: initial[0].who, text: r.reply! }]);
      if (speak && "speechSynthesis" in window) { const u = new SpeechSynthesisUtterance(r.reply); u.lang = codes[language]; speechSynthesis.speak(u); }
    }
    setBusy("");
  }
  function mic() {
    const w = window as any, Rec = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Rec) return setError("Voice input is not supported in this browser. Please type instead.");
    const rec = new Rec(); rec.lang = codes[language];
    rec.onresult = (e: any) => setDraft((d) => `${d} ${e.results[0][0].transcript}`.trim());
    rec.onerror = () => setError("The microphone could not be used.");
    rec.onend = () => setListening(false);
    setListening(true); rec.start();
  }
  async function finish() {
    setBusy("score"); setError("");
    const r: { error?: string } = await finishRoleplay(id).catch(() => ({ error: "Connection lost. Please try again." }));
    if (r.error) { setError(r.error); setBusy(""); } else router.refresh();
  }
  return (<div className="max-w-3xl border border-rule">
    <div className="flex items-center justify-between border-b border-rule p-3"><label className="text-xs text-muted"><input type="checkbox" checked={speak} onChange={(e) => setSpeak(e.target.checked)} /> Read replies aloud</label><button onClick={finish} disabled={!!busy} className="btn-solid">{busy === "score" ? "Scoring…" : "Finish and score"}</button></div>
    <div className="max-h-[55vh] space-y-3 overflow-y-auto p-4" aria-live="polite">
      {lines.map((l, i) => <div key={i} className={`flex ${l.who === "You" ? "justify-end" : ""}`}><div className="max-w-[85%] border border-rule bg-panel px-3 py-2"><p className="kicker mb-1">{l.who}</p><p className="text-sm">{l.text}</p></div></div>)}
      {busy === "reply" && <p className="kicker">Buyer is replying…</p>}<div ref={end} />
    </div>
    {error && <p role="alert" className="px-4 pb-2 text-sm text-bad">{error}</p>}
    <form onSubmit={send} className="flex gap-2 border-t border-rule p-3">
      <button type="button" onClick={mic} className="btn-line" aria-pressed={listening}>{listening ? "Listening…" : "Mic"}</button>
      <input value={draft} onChange={(e) => setDraft(e.target.value)} className="input" placeholder="Say your line…" aria-label="Your line" maxLength={1500} />
      <button className="btn-solid" disabled={!!busy || !draft.trim()}>Send</button>
    </form>
  </div>);
}
