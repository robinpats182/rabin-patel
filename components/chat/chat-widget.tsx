"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Sparkles, X, Send, Loader2, Bot } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
};

const API_URL = process.env.NEXT_PUBLIC_CHAT_API_URL;

const SUGGESTED_PROMPTS = [
  "What are Rabin's technical skills?",
  "Tell me about his recent projects",
  "What's his work experience?",
  "Is he open to relocation?",
];

// ---- Typewriter: reveals text progressively into a target message ----
function useTypewriter(
  fullText: string,
  onUpdate: (partial: string) => void,
  onDone: () => void,
  speed = 18, // ms per chunk
) {
  useEffect(() => {
    let i = 0;
    const chunkSize = 2; // characters per tick — bump up for faster reveal
    const interval = setInterval(() => {
      i += chunkSize;
      onUpdate(fullText.slice(0, i));
      if (i >= fullText.length) {
        clearInterval(interval);
        onDone();
      }
    }, speed);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullText]);
}

function TypingMessage({ text, onDone }: { text: string; onDone: () => void }) {
  const [display, setDisplay] = useState("");
  useTypewriter(text, setDisplay, onDone);
  return (
    <>
      {display}
      <span className="chat-caret" aria-hidden="true" />
    </>
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi, I'm Rabin's AI assistant. I can walk you through his experience, skills, or projects — pick something below, or ask your own question.",
    },
  ]);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!panelRef.current) return;
    if (open) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 24, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" },
      );
    }
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const sendMessageWithText = async (text: string) => {
    const question = text.trim();
    if (!question || loading) return;

    setShowSuggestions(false);
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.answer, streaming: true }]);
    } catch {
      setError("Couldn't reach the assistant — it may be waking up, try again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = () => sendMessageWithText(input);
  const sendSuggestion = (prompt: string) => sendMessageWithText(prompt);

  const finishStreaming = (index: number) => {
    setMessages((prev) =>
      prev.map((m, i) => (i === index ? { ...m, streaming: false } : m)),
    );
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-widget">
      {open && (
        <div className="chat-panel" ref={panelRef}>
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-avatar">
                <Sparkles size={16} />
              </div>
              <div>
                <strong>Ask about Rabin</strong>
                <span>AI assistant · grounded in his CV</span>
              </div>
            </div>
            <button aria-label="Close chat" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </div>

          <div className="chat-messages" ref={scrollRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chat-row ${m.role}`}>
                {m.role === "assistant" && (
                  <div className="chat-avatar chat-avatar-sm">
                    <Sparkles size={12} />
                  </div>
                )}
                <div className={`chat-bubble ${m.role}`}>
                  {m.role === "assistant" && m.streaming ? (
                    <TypingMessage text={m.content} onDone={() => finishStreaming(i)} />
                  ) : (
                    m.content
                  )}
                </div>
              </div>
            ))}

            {showSuggestions && messages.length === 1 && (
              <div className="chat-suggestions">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    className="chat-suggestion-chip"
                    onClick={() => sendSuggestion(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="chat-row assistant">
                <div className="chat-avatar chat-avatar-sm">
                  <Sparkles size={12} />
                </div>
                <div className="chat-bubble assistant chat-typing">
                  <Loader2 size={14} className="chat-spin" />
                  Thinking…
                </div>
              </div>
            )}
            {error && <div className="chat-error">{error}</div>}
          </div>

          <div className="chat-input-row">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Ask a question…"
              rows={1}
            />
            <button aria-label="Send message" onClick={sendMessage} disabled={loading || !input.trim()}>
              <Send size={16} />
            </button>
          </div>
        </div>
      )}

      <button className="chat-toggle" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close chat" : "Open chat"}>
        <span className="chat-toggle-pulse" aria-hidden="true" />
        {open ? <X size={22} /> : <Bot size={24} />}
      </button>
    </div>
  );
}