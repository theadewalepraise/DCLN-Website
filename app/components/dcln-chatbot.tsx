"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { guideAnswer, type ChatLink, type GuideCatalogue, type GuideContext } from "@/lib/dcln-guide";

type ChatMessage = { id: number; role: "assistant" | "user"; text: string; links?: ChatLink[]; suggestions?: string[] };

const firstMessage: ChatMessage = {
  id: 1,
  role: "assistant",
  text: "Hi! I’m your DCLN guide. Ask me about the network, its founder, Legacy Conference, the Awards or the Institute. You can ask follow-up questions too.",
  suggestions: ["Who founded DCLN?", "Any upcoming events?", "Tell me about the Institute"],
};

export default function DclnChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([firstMessage]);
  const [busy, setBusy] = useState(false);
  const catalogueRef = useRef<GuideCatalogue | null>(null);
  const requestRef = useRef<Promise<GuideCatalogue | null> | null>(null);
  const contextRef = useRef<GuideContext>({});
  const busyRef = useRef(false);
  const sessionRef = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const messageId = useRef(2);

  function refreshCatalogue() {
    if (requestRef.current) return requestRef.current;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 4000);
    const task = fetch("/api/opportunities", { cache: "no-store", signal: controller.signal })
      .then(async response => response.ok ? (await response.json()) as GuideCatalogue : null)
      .then((data: GuideCatalogue | null) => {
        if (data && Array.isArray(data.events) && Array.isArray(data.programmes)) {
          catalogueRef.current = data;
          return data;
        }
        catalogueRef.current = null;
        return null;
      })
      .catch(() => { catalogueRef.current = null; return null; })
      .finally(() => { window.clearTimeout(timeout); requestRef.current = null; });
    requestRef.current = task;
    return task;
  }

  useEffect(() => {
    if (!isOpen) return;
    void refreshCatalogue();
    const refreshInterval = window.setInterval(() => { void refreshCatalogue(); }, 60_000);
    return () => window.clearInterval(refreshInterval);
  }, [isOpen]);

  useEffect(() => {
    if (messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
  }, [messages, busy, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  async function ask(question: string) {
    const trimmed = question.trim().slice(0, 800);
    if (!trimmed || busyRef.current) return;
    busyRef.current = true;
    const session = sessionRef.current;
    setMessages(current => [...current, { id: messageId.current++, role: "user", text: trimmed }]);
    setInput("");
    setBusy(true);
    try {
      // Wait for real catalogue data when first opening the chat; there is no external AI request.
      const catalogue = catalogueRef.current ?? await refreshCatalogue();
      if (session !== sessionRef.current) return;
      const match = guideAnswer(trimmed, catalogue, contextRef.current);
      contextRef.current = match.context;
      const { context: _context, ...reply } = match;
      setMessages(current => [...current, { id: messageId.current++, role: "assistant", ...reply }]);
    } catch {
      if (session === sessionRef.current) setMessages(current => [...current, { id: messageId.current++, role: "assistant", text: "I couldn’t process that question just now. Try rephrasing it, or email the DCLN team directly.", links: [{ label: "Email DCLN", href: "mailto:doxacityleadershipnetwork@gmail.com" }] }]);
    } finally {
      if (session === sessionRef.current) {
        busyRef.current = false;
        setBusy(false);
        inputRef.current?.focus();
      }
    }
  }

  function reset() {
    sessionRef.current++;
    busyRef.current = false;
    contextRef.current = {};
    setMessages([firstMessage]);
    setInput("");
    setBusy(false);
    inputRef.current?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(input);
  }

  const suggestions = !busy && messages.at(-1)?.role === "assistant" ? messages.at(-1)?.suggestions || [] : [];

  return (
    <div className="dcln-chatbot">
      {isOpen && <section id="dcln-chat-panel" className="chat-panel" aria-label="DCLN virtual guide" aria-modal="false" role="dialog">
        <div className="chat-header"><div><span className="chat-status-dot"></span><div><strong>Ask DCLN</strong><small>Your DCLN information guide</small></div></div><div className="chat-header-actions"><button className="chat-reset" type="button" onClick={reset} aria-label="Start a new conversation" title="Start a new conversation">↻</button><button className="chat-close" type="button" onClick={() => setIsOpen(false)} aria-label="Close chat">×</button></div></div>
        <div className="chat-messages" ref={messagesRef} aria-live="polite" aria-relevant="additions text" aria-busy={busy}>
          {messages.map(message => <article className={`chat-message chat-message--${message.role}`} key={message.id}>
            <p>{message.text}</p>
            {!!message.links?.length && <div className="chat-links">{message.links.map(link => <a href={link.href} key={`${message.id}-${link.href}`} target={link.href.startsWith("https://") ? "_blank" : undefined} rel={link.href.startsWith("https://") ? "noreferrer" : undefined}>{link.label}<span aria-hidden="true">↗</span></a>)}</div>}
          </article>)}
          {busy && <article className="chat-message chat-typing" aria-label="Checking DCLN information"><span></span><span></span><span></span></article>}
        </div>
        <div className="chat-suggestions" aria-label="Suggested follow-up questions">{suggestions.map(question => <button key={question} type="button" onClick={() => void ask(question)}>{question}</button>)}</div>
        <form className="chat-input-row" onSubmit={submit}><label className="visually-hidden" htmlFor="dcln-chat-input">Ask DCLN a question</label><input id="dcln-chat-input" ref={inputRef} value={input} onChange={event => setInput(event.target.value)} placeholder="Ask a question…" autoComplete="off" maxLength={800} /><button type="submit" aria-label="Send message" disabled={busy || !input.trim()}>Send <span aria-hidden="true">↑</span></button></form>
        <p className="chat-footnote">Uses DCLN’s published information. Chats stay on your device.</p>
      </section>}
      <button className={`chat-launcher${isOpen ? " is-open" : ""}`} type="button" onClick={() => setIsOpen(open => !open)} aria-expanded={isOpen} aria-controls="dcln-chat-panel" aria-label={isOpen ? "Close DCLN chat" : "Open DCLN chat"}>
        {isOpen ? <span aria-hidden="true">×</span> : <><span className="chat-launcher-icon" aria-hidden="true">✳</span><span>Ask DCLN</span></>}
      </button>
    </div>
  );
}
