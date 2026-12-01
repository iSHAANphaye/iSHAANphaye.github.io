"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import {
  Bot,
  Check,
  Copy,
  Maximize2,
  Minimize2,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface Message {
  role: "assistant" | "user";
  content: string;
}

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I am **Ishaan's Grounded AI Assistant** powered by **Gemini 3.5 Flash-Lite**.\n\nAsk me anything about his projects (*ClipSense AI*, *C++ Mini DB*, *GPT-2*), verified benchmarks, ML internship at Datanomers, skills, or immediate availability.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [remaining, setRemaining] = useState(10);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const loadingRef = useRef(loading);
  const remainingRef = useRef(remaining);
  loadingRef.current = loading;
  remainingRef.current = remaining;

  const sendQuestion = useCallback(async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loadingRef.current || remainingRef.current <= 0) return;

    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);
    loadingRef.current = true;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = await res.json();
      if (typeof data.remaining === "number") {
        setRemaining(data.remaining);
        remainingRef.current = data.remaining;
      }

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.error || "Unable to respond right now.",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Network connection error. Please try again or reach out to Ishaan directly.",
        },
      ]);
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }, []);

  // Allow other components (like StickyNav or ProjectModal) to open the chatbot
  useEffect(() => {
    const handleOpenChat = (e: Event) => {
      const customEvent = e as CustomEvent<{ prompt?: string }>;
      setIsOpen(true);
      if (customEvent.detail?.prompt) {
        sendQuestion(customEvent.detail.prompt);
      }
    };
    window.addEventListener("open-ai-chat", handleOpenChat);
    return () => window.removeEventListener("open-ai-chat", handleOpenChat);
  }, [sendQuestion]);

  // Auto-scroll on new message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, loading]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 220);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Keyboard shortcut: Esc to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              type="button"
              onClick={() => setIsOpen(true)}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative flex items-center gap-2.5 rounded-full bg-blue-600 px-4 py-3 text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-400/50 cursor-pointer"
              aria-label="Open AI Assistant Chatbot"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
              </span>

              <Sparkles className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12" />
              <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap">
                Ask Ishaan AI
              </span>

              <span className="hidden font-mono text-[11px] font-medium text-blue-100 sm:inline whitespace-nowrap">
                ({remaining}/10)
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Chat Panel Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 pointer-events-none flex sm:items-end sm:justify-end sm:p-6">
            {/* Backdrop overlay on mobile */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs sm:hidden pointer-events-auto"
            />

            <motion.div
              role="dialog"
              aria-label="Ishaan AI Assistant"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              className={`pointer-events-auto flex flex-col overflow-hidden bg-[var(--surface-card)] shadow-2xl border border-[var(--border-subtle)] ${
                isExpanded
                  ? "fixed inset-2 sm:inset-6 sm:bottom-6 sm:right-6 sm:left-auto sm:top-auto sm:w-[680px] sm:h-[82vh] rounded-2xl"
                  : "fixed inset-x-0 bottom-0 h-[85vh] sm:static sm:h-[610px] sm:w-[440px] rounded-t-2xl sm:rounded-2xl"
              }`}
            >
              {/* Header — single-row flex with min-w-0 + shrink-0 to eliminate wrapping */}
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--surface-muted)] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
                    <Sparkles className="h-4 w-4" />
                    <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--surface-card)] bg-emerald-500" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-[var(--ink-primary)] truncate">
                      Ishaan AI
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    title="Remaining AI queries in this rate-limit window"
                    className="whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink-primary)]"
                  >
                    {remaining}/10
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsExpanded(!isExpanded)}
                    aria-label={isExpanded ? "Collapse panel" : "Expand panel"}
                    className="hidden sm:inline-flex rounded-lg p-1.5 text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    {isExpanded ? (
                      <Minimize2 className="h-3.5 w-3.5" />
                    ) : (
                      <Maximize2 className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close chat"
                    className="rounded-lg p-1.5 text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Messages Area (with unclipped starter prompts right below greeting) */}
              <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 ${
                      msg.role === "user" ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs ${
                        msg.role === "user"
                          ? "bg-gray-900 text-white dark:bg-blue-600"
                          : "bg-blue-500/12 text-blue-600 dark:text-blue-400"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <User className="h-3.5 w-3.5" />
                      ) : (
                        <Bot className="h-3.5 w-3.5" />
                      )}
                    </div>

                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-gray-900 text-white dark:bg-blue-600 rounded-br-sm"
                          : "border border-[var(--border-subtle)] bg-[var(--surface-muted)] text-[var(--ink-primary)] rounded-bl-sm"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <div className="whitespace-pre-wrap">{msg.content}</div>
                      ) : (
                        <MarkdownRenderer content={msg.content} />
                      )}
                    </div>
                  </div>
                ))}

                {/* Clean starter prompts inside the chat scroll view when no user messages sent yet — zero clipping, softer secondary tone */}
                {messages.length === 1 && !loading && (
                  <div className="pl-9 pt-1 space-y-2 opacity-80">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]/75">
                      Suggested Questions
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {PROFILE.suggestedAiQuestions.map((q) => (
                        <button
                          key={q}
                          type="button"
                          disabled={loading || remaining <= 0}
                          onClick={() => sendQuestion(q)}
                          className="w-full text-left rounded-xl border border-[var(--border-subtle)]/70 bg-[var(--surface-card)]/40 px-3 py-2 text-xs font-normal text-[var(--ink-muted)] transition-colors hover:border-blue-500/50 hover:bg-blue-500/8 hover:text-[var(--ink-primary)] disabled:opacity-40 cursor-pointer"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {loading && (
                  <div className="flex items-center gap-2 font-mono text-xs text-[var(--ink-muted)] pl-9">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-blue-600" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-blue-600 [animation-delay:0.2s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-blue-600 [animation-delay:0.4s]" />
                    <span className="ml-1">Synthesizing...</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendQuestion(input);
                }}
                className="border-t border-[var(--border-subtle)] bg-[var(--surface-card)] p-3 sm:p-3.5"
              >
                <div className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-3 py-1.5 transition-colors focus-within:border-blue-500 focus-within:bg-[var(--surface-card)] focus-within:ring-2 focus-within:ring-blue-500/15">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    maxLength={300}
                    disabled={loading || remaining <= 0}
                    placeholder={
                      remaining > 0
                        ? "Ask about ClipSense AI, C++ engine, skills..."
                        : "Session limit reached. Reach out via email!"
                    }
                    className="flex-1 bg-transparent py-1 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim() || remaining <= 0}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-700 disabled:bg-[var(--border-subtle)] disabled:text-[var(--ink-muted)] cursor-pointer disabled:cursor-not-allowed"
                    aria-label="Send message"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[10px] text-[var(--ink-muted)] font-mono px-1">
                  <span>Grounded on verified facts</span>
                  <span>{input.length}/300</span>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Enhanced Markdown Component for rendering AI responses with bold, italic,
 * code blocks, lists, and KaTeX math formulas.
 */
function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="markdown-body prose prose-sm max-w-none text-[var(--ink-primary)] space-y-2">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          p: ({ children }) => (
            <p className="my-1.5 leading-relaxed text-sm">{children}</p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-[var(--ink-primary)]">
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="italic text-[var(--ink-primary)]/90">{children}</em>
          ),
          ul: ({ children }) => (
            <ul className="my-2 ml-4 list-disc space-y-1 text-sm">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="my-2 ml-4 list-decimal space-y-1 text-sm">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="leading-relaxed">{children}</li>
          ),
          code: ({ className, children, ...props }) => {
            const isInline = !className;
            if (isInline) {
              return (
                <code
                  className="rounded-md bg-blue-500/10 px-1.5 py-0.5 font-mono text-xs font-medium text-blue-600 dark:text-blue-400 border border-blue-500/20"
                  {...props}
                >
                  {children}
                </code>
              );
            }
            return (
              <CodeBlock className={className}>{String(children)}</CodeBlock>
            );
          },
          blockquote: ({ children }) => (
            <blockquote className="my-2 border-l-2 border-blue-500 pl-3 italic text-[var(--ink-muted)]">
              {children}
            </blockquote>
          ),
          table: ({ children }) => (
            <div className="my-2 overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
              <table className="w-full text-left text-xs">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="bg-[var(--surface-hover)] px-2.5 py-1.5 font-mono font-semibold text-[var(--ink-primary)] border-b border-[var(--border-subtle)]">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-2.5 py-1.5 border-b border-[var(--border-subtle)] text-[var(--ink-muted)]">
              {children}
            </td>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 underline hover:opacity-80"
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

function CodeBlock({
  className,
  children,
}: {
  className?: string;
  children: string;
}) {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || "");
  const lang = match ? match[1] : "";

  const handleCopy = () => {
    navigator.clipboard.writeText(children.replace(/\n$/, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-2.5 overflow-hidden rounded-xl border border-gray-800 bg-gray-950 text-gray-100">
      <div className="flex items-center justify-between border-b border-gray-800 bg-gray-900/80 px-3 py-1.5 text-[11px] font-mono text-gray-400">
        <span>{lang || "code"}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1 rounded px-1.5 py-0.5 text-gray-400 transition hover:bg-gray-800 hover:text-white cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed">
        <code>{children}</code>
      </pre>
    </div>
  );
}
