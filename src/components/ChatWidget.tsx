"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X, Bot } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const starter: Msg = {
  role: "assistant",
  content:
    "Hi! I'm the S2 Automotive assistant. Ask me about our services, pricing, the 3-month warranty, or how booking works."
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([starter]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, open]);

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    const next: Msg[] = [...msgs, { role: "user" as const, content: text }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-10) })
      });
      const data = await res.json();
      setMsgs([...next, { role: "assistant", content: data.reply || "Sorry, something went wrong — please call us instead." }]);
    } catch {
      setMsgs([...next, { role: "assistant", content: "I couldn't connect just now. Please try again, or call the workshop directly." }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close chat" : "Chat with us"}
        className="fixed bottom-20 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-brand-500 text-ink-950 shadow-glow transition-transform hover:scale-105 lg:bottom-6"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="S2 Automotive chat assistant"
          className="glass fixed bottom-36 right-4 z-50 flex h-[28rem] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden lg:bottom-24"
        >
          <div className="flex items-center gap-2 border-b border-white/10 bg-ink-900/80 px-4 py-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-500/20 text-brand-400"><Bot size={18} /></span>
            <div>
              <p className="text-sm font-semibold">S2 Assistant</p>
              <p className="text-xs text-ink-400">Typically replies instantly</p>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm ${
                    m.role === "user" ? "bg-brand-500 text-ink-950" : "bg-white/10 text-ink-100"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {busy && (
              <div className="flex justify-start">
                <div className="skeleton h-9 w-24" aria-label="Assistant is typing" />
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); send(); }}
            className="flex gap-2 border-t border-white/10 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about services, prices…"
              aria-label="Message"
              className="input py-2.5"
            />
            <button type="submit" className="btn-primary px-3" aria-label="Send" disabled={busy}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
