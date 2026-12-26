"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { ChatIcon } from "./chat-icons";
import { ChatMessageView } from "./chat-message";
import { ChatComposer } from "./chat-composer";
import { ChatHeroArt } from "./chat-hero-art";
import { getDemoReply, type ChatThread } from "./chat-data";

const STORAGE_KEY = "crearemind-customer-chat-demo-v1";
const suggestions = [
  "How do I get started?",
  "Where can I find my invoice?",
  "How do I connect an integration?",
];
const makeId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
const newThread = (): ChatThread => ({
  id: makeId(),
  title: "New conversation",
  updatedAt: new Date().toISOString(),
  messages: [],
  handoff: false,
});

export default function CustomerChat() {
  const [threads, setThreads] = useState<ChatThread[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [input, setInput] = useState("");
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [failures, setFailures] = useState<Record<string, string>>({});
  const [showHandoff, setShowHandoff] = useState(false);
  const [reason, setReason] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const active = threads.find((thread) => thread.id === activeId);
  const failure = activeId ? failures[activeId] : undefined;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatThread[];
        if (Array.isArray(parsed)) {
          setThreads(parsed);
          setActiveId(parsed[0]?.id ?? null);
        }
      }
    } catch {
      /* The chat remains usable when browser storage is unavailable. */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
    } catch {
      /* Storage may be disabled. */
    }
  }, [threads, ready]);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [activeId, active?.messages.length, pendingId, failure]);

  function startNew() {
    setActiveId(null);
    setInput("");
    setShowHistory(false);
    window.setTimeout(() => inputRef.current?.focus(), 0);
  }

  function selectThread(id: string) {
    setActiveId(id);
    setInput("");
    setShowHistory(false);
  }

  async function respond(threadId: string, question: string) {
    setPendingId(threadId);
    setFailures((current) => {
      const next = { ...current };
      delete next[threadId];
      return next;
    });
    try {
      const reply = await getDemoReply(question);
      setThreads((items) =>
        items.map((thread) =>
          thread.id === threadId
            ? {
                ...thread,
                updatedAt: new Date().toISOString(),
                messages: [
                  ...thread.messages,
                  {
                    id: makeId(),
                    role: "assistant",
                    text: reply.text,
                    sourceIds: reply.sourceIds,
                  },
                ],
              }
            : thread,
        ),
      );
    } catch {
      setFailures((current) => ({ ...current, [threadId]: question }));
    } finally {
      setPendingId(null);
    }
  }

  function send(question: string) {
    const text = question.trim();
    if (!text || pendingId || failure) return;
    const thread = active ?? newThread();
    const updated: ChatThread = {
      ...thread,
      title: thread.messages.length ? thread.title : text.slice(0, 48),
      updatedAt: new Date().toISOString(),
      messages: [...thread.messages, { id: makeId(), role: "customer", text }],
    };
    setThreads((items) => [
      updated,
      ...items.filter((item) => item.id !== updated.id),
    ]);
    setActiveId(updated.id);
    setInput("");
    void respond(updated.id, text);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(input);
  }

  function handleKey(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      send(input);
    }
  }

  function requestHandoff(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const thread = active ?? newThread();
    const message =
      "Human support requested." + (reason.trim() ? " " + reason.trim() : "");
    const updated: ChatThread = {
      ...thread,
      title: thread.messages.length ? thread.title : "Human support request",
      handoff: true,
      updatedAt: new Date().toISOString(),
      messages: [
        ...thread.messages,
        { id: makeId(), role: "system", text: message },
      ],
    };
    setThreads((items) => [
      updated,
      ...items.filter((item) => item.id !== updated.id),
    ]);
    setActiveId(updated.id);
    setReason("");
    setShowHandoff(false);
  }

  return (
    <div className="chat-app">
      <aside
        className={"chat-sidebar" + (showHistory ? " chat-sidebar-open" : "")}
      >
        <div className="chat-brand">
          <span className="chat-brand-icon">
            <ChatIcon name="spark" />
          </span>
          <strong>CreareMind</strong>
          <span className="chat-brand-tag">Support</span>
          <button
            className="chat-mobile-close"
            onClick={() => setShowHistory(false)}
            aria-label="Close history"
          >
            <ChatIcon name="close" />
          </button>
        </div>
        <button className="chat-new" onClick={startNew}>
          <ChatIcon name="plus" size={18} /> New conversation
        </button>
        <div className="chat-history-label">
          <ChatIcon name="clock" size={15} /> Conversation history
        </div>
        <nav className="chat-history" aria-label="Conversation history">
          {threads.length ? (
            threads.map((thread) => (
              <button
                key={thread.id}
                className={
                  "chat-history-item" +
                  (activeId === thread.id ? " selected" : "")
                }
                onClick={() => selectThread(thread.id)}
              >
                <ChatIcon name="message" size={17} />
                <span>{thread.title}</span>
              </button>
            ))
          ) : (
            <p>Your conversations will appear here.</p>
          )}
        </nav>
        <Link className="chat-help-card" href="/chat/sources">
          <span className="chat-footer-icon">
            <ChatIcon name="book" size={20} />
          </span>
          <span>
            <strong>Help center</strong>
            <small>Browse support guides</small>
          </span>
          <span className="chat-help-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
        <div className="chat-sidebar-footer">
          <span className="chat-footer-mark">
            <ChatIcon name="spark" size={15} />
          </span>
          <span>
            <strong>CreareMind Support</strong>
            <small>Customer portal</small>
          </span>
        </div>
      </aside>
      {showHistory && (
        <button
          className="chat-scrim"
          aria-label="Close history"
          onClick={() => setShowHistory(false)}
        />
      )}
      <main className="chat-main">
        <header className="chat-header">
          <button
            className="chat-menu"
            onClick={() => setShowHistory(true)}
            aria-label="Open conversation history"
          >
            <ChatIcon name="menu" />
          </button>
          <div className="chat-header-title">
            <span className="chat-breadcrumb">
              Customer portal <b>/</b> Support chat
            </span>
            <strong>Customer support</strong>
          </div>
          <span className="chat-online">
            <i /> AI assistant
          </span>
          <button
            className="chat-human"
            onClick={() => setShowHandoff(true)}
            disabled={active?.handoff}
          >
            <ChatIcon name="headset" size={17} />{" "}
            {active?.handoff ? "Handoff requested" : "Request human support"}
          </button>
        </header>
        <div className="chat-scroll">
          {!active?.messages.length ? (
            <section className="chat-welcome">
              <ChatHeroArt />
              <span className="chat-eyebrow">CREAREMIND SUPPORT</span>
              <h1>How can we help you today?</h1>
              <p>
                Ask about your workspace, billing, or integrations. I’ll find an
                answer and share the supporting guide.
              </p>
              <div className="chat-suggestion-section">
                <span className="chat-suggestion-label">
                  Suggested questions
                </span>
                <div className="chat-suggestions">
                  {suggestions.map((question, index) => (
                    <button
                      key={question}
                      onClick={() => send(question)}
                      disabled={!!pendingId}
                    >
                      <span className="chat-suggestion-icon">
                        <ChatIcon
                          name={
                            index === 0
                              ? "spark"
                              : index === 1
                                ? "file"
                                : "message"
                          }
                          size={19}
                        />
                      </span>
                      <span>{question}</span>
                      <span
                        className="chat-suggestion-arrow"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          ) : (
            <div className="chat-thread" aria-live="polite">
              <div className="chat-thread-date">Conversation</div>
              {active.messages.map((message) => (
                <ChatMessageView key={message.id} message={message} />
              ))}
              {pendingId === activeId && (
                <div className="chat-thinking">
                  <span className="chat-avatar">
                    <ChatIcon name="spark" size={18} />
                  </span>{" "}
                  Finding an answer<span className="chat-dots">...</span>
                </div>
              )}
              {failure && activeId && (
                <div className="chat-error" role="alert">
                  The reply could not be loaded.{" "}
                  <button
                    onClick={() => void respond(activeId, failure)}
                    disabled={!!pendingId}
                  >
                    Try again
                  </button>
                </div>
              )}
            </div>
          )}
          <div ref={bottom} />
        </div>
        <ChatComposer
          value={input}
          inputRef={inputRef}
          disabled={!!pendingId || !!failure}
          onChange={setInput}
          onSubmit={submit}
          onKeyDown={handleKey}
        />
      </main>
      {showHandoff && (
        <div
          className="chat-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowHandoff(false);
          }}
        >
          <section
            className="chat-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="handoff-title"
          >
            <button
              className="chat-modal-close"
              onClick={() => setShowHandoff(false)}
              aria-label="Close"
            >
              <ChatIcon name="close" />
            </button>
            <span className="chat-welcome-icon">
              <ChatIcon name="headset" size={25} />
            </span>
            <h2 id="handoff-title">Request human support</h2>
            <p>
              Add a short note for the support team. This demo saves the request
              with your conversation.
            </p>
            <form onSubmit={requestHandoff}>
              <label>
                What do you need help with?{" "}
                <textarea
                  rows={3}
                  value={reason}
                  maxLength={1000}
                  onChange={(event) => setReason(event.target.value)}
                  placeholder="Describe your issue (optional)"
                />
              </label>
              <button className="chat-submit-handoff" type="submit">
                Request support
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
