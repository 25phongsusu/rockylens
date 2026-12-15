'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  RotateCcw,
  ExternalLink,
  ArrowLeft,
  ChevronRight,
  Headphones,
  Home,
} from 'lucide-react';
import {
  CHAT_SCENARIO_GROUPS,
  ChatScenarioItem,
  buildConversationSummary,
  triggerBitrix24Open,
} from './chatScenarios';
import { siteConfig } from '@/config/site';

interface SourceLink {
  title: string;
  url: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: SourceLink[];
  isScenario?: boolean;
}

const FALLBACK_REPLY = 'hệ thống đang bận, vui lòng thử lại sau';
const BITRIX_POPUP_DELAY_MS = 6 * 60 * 1000; // 6 minutes (within 5-10 min window)

const INITIAL_GREETING: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Xin chào! Chọn nhanh **1 trong 4 nhóm kịch bản** bên dưới để xem câu trả lời ngay, hoặc **nhập câu hỏi riêng** để Trợ lý AI giải đáp theo dữ liệu website.',
};

const VERCEL_CHAT_URL = 'https://rockylens-chat-api.vercel.app/api/chat';

function getChatEndpoint() {
  if (typeof window !== 'undefined' && window.location.hostname.endsWith('github.io')) {
    return VERCEL_CHAT_URL;
  }
  return process.env.NEXT_PUBLIC_CHAT_API_URL || '/api/chat';
}

function renderMessageText(text: string) {
  const tokenRe = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(tokenRe);
    return (
      <p key={lineIdx} className={lineIdx > 0 ? 'mt-1.5 leading-relaxed' : 'leading-relaxed'}>
        {parts.map((part, idx) => {
          if (!part) return null;
          if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
            const splitAt = part.indexOf('](');
            const label = part.slice(1, splitAt);
            const href = part.slice(splitAt + 2, -1).trim();
            if (href.startsWith('/')) {
              return (
                <Link
                  key={idx}
                  href={href}
                  className="font-semibold text-[var(--color-primary)] underline underline-offset-2 hover:text-[var(--color-primary-hover)]"
                >
                  {label}
                </Link>
              );
            }
            if (href.startsWith('https://')) {
              return (
                <a
                  key={idx}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--color-primary)] underline underline-offset-2 hover:text-[var(--color-primary-hover)] inline-flex items-center gap-0.5"
                >
                  <span>{label}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              );
            }
            return <React.Fragment key={idx}>{label}</React.Fragment>;
          }
          if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return (
              <strong key={idx} className="font-bold">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        })}
      </p>
    );
  });
}

export default function AiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [showMenu, setShowMenu] = useState(true);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showBitrixPrompt, setShowBitrixPrompt] = useState(false);
  const [hasHandedOff, setHasHandedOff] = useState(false);
  const [bitrixReady, setBitrixReady] = useState(false);
  const listEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Reveal "Tham khảo nhanh" button right after the Bitrix24 widget appears (with fallback for ad-blockers)
  useEffect(() => {
    let revealTimer: number | undefined;
    let done = false;

    const markReady = (delay = 0) => {
      if (done) return;
      done = true;
      observer?.disconnect();
      window.clearTimeout(fallbackTimer);
      revealTimer = window.setTimeout(() => setBitrixReady(true), delay);
    };

    const observer = new MutationObserver(() => {
      if (document.querySelector('.b24-widget-button-wrapper')) {
        markReady(200);
      }
    });

    if (document.querySelector('.b24-widget-button-wrapper')) {
      markReady(0);
    } else {
      observer.observe(document.body, { childList: true, subtree: true });
    }

    const fallbackTimer = window.setTimeout(() => markReady(0), 6500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
      if (revealTimer !== undefined) window.clearTimeout(revealTimer);
    };
  }, []);

  const activeGroup = CHAT_SCENARIO_GROUPS.find((g) => g.id === activeGroupId) || null;

  useEffect(() => {
    if (!isOpen) return;
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isLoading, activeGroupId, showMenu]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Show Bitrix24 advisor invitation popup after 6 minutes (within 5-10 min window)
  useEffect(() => {
    if (hasHandedOff) return;
    const timer = window.setTimeout(() => {
      setShowBitrixPrompt(true);
    }, BITRIX_POPUP_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [hasHandedOff]);

  const handleHandoffToBitrix = () => {
    const summary = buildConversationSummary(messages);
    setHasHandedOff(true);
    setShowBitrixPrompt(false);
    setIsOpen(false);
    triggerBitrix24Open(summary);
  };

  // Instant scripted reply (does NOT call AI)
  const handleSelectScenario = (item: ChatScenarioItem) => {
    if (isLoading) return;
    const ts = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `u-${ts}`, role: 'user', content: item.question },
      {
        id: `a-${ts + 1}`,
        role: 'assistant',
        content: item.answer,
        sources: item.sources,
        isScenario: true,
      },
    ]);
    setShowMenu(false);
  };

  // Free-text input calls AI
  const sendMessageToAi = async (rawText: string) => {
    const clean = rawText.trim();
    if (!clean || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: clean,
    };

    const nextHistory = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-4)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setShowMenu(false);
    setInput('');
    setIsLoading(true);

    let replyText = FALLBACK_REPLY;
    let sources: SourceLink[] = [];

    try {
      const res = await fetch(getChatEndpoint(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: clean, history: nextHistory }),
      });

      if (res.ok) {
        const data = await res.json().catch(() => null);
        if (data && typeof data.reply === 'string' && data.reply.trim().length > 0) {
          replyText = data.reply.trim();
          if (Array.isArray(data.sources)) {
            sources = data.sources.filter(
              (s: unknown): s is SourceLink =>
                Boolean(s) &&
                typeof (s as SourceLink).title === 'string' &&
                typeof (s as SourceLink).url === 'string' &&
                ((s as SourceLink).url.startsWith('/') || (s as SourceLink).url.startsWith('https://'))
            );
          }
        }
      }
    } catch {
      replyText = FALLBACK_REPLY;
    } finally {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: replyText,
          sources,
        },
      ]);
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessageToAi(input);
  };

  const handleReset = () => {
    if (isLoading) return;
    setMessages([INITIAL_GREETING]);
    setActiveGroupId(null);
    setShowMenu(true);
    setInput('');
    inputRef.current?.focus();
  };

  return (
    <div
      className={`fixed bottom-5 right-5 flex flex-col items-end gap-3 ${
        isOpen ? 'z-[2147483000]' : 'z-40'
      }`}
    >
      {/* Delayed Bitrix24 Handoff Popup (5-10 min) */}
      {showBitrixPrompt && !isOpen && (
        <div
          role="status"
          className="w-[290px] sm:w-[320px] rounded-2xl bg-white border border-slate-200 shadow-2xl p-3.5 space-y-2.5 animate-in fade-in slide-in-from-bottom-2"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                <Headphones className="w-4 h-4" />
              </span>
              <p className="text-xs font-bold text-slate-800 leading-snug">
                Bạn muốn nhắn tin trực tiếp với tư vấn viên Rocky Lens không?
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowBitrixPrompt(false)}
              aria-label="Đóng gợi ý"
              className="text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleHandoffToBitrix}
              className="flex-1 button-primary px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer"
            >
              Nhắn tư vấn viên
            </button>
            <a
              href={siteConfig.zalo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[#0068FF] hover:opacity-90 transition-opacity"
            >
              Zalo
            </a>
            {siteConfig.social.facebook && (
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[#1877F2] hover:opacity-90 transition-opacity"
              >
                FB
              </a>
            )}
          </div>
        </div>
      )}

      {isOpen && (
        <section
          data-seo-geo="ai-rag-widget"
          role="dialog"
          aria-label="Trợ lý Rocky Lens"
          className="w-[calc(100vw-2rem)] sm:w-[400px] max-h-[76vh] bg-white rounded-2xl shadow-2xl border border-[var(--color-border)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="b2b-gradient text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[var(--button-start)]" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold truncate">Trợ Lý Rocky Lens</div>
                <div className="text-[11px] text-cyan-100/90 truncate">
                  Chọn kịch bản hoặc nhập câu hỏi cho AI
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Về menu chính"
                aria-label="Về menu chính"
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Đóng khung chat"
                aria-label="Đóng khung chat"
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages & Scenario Menu */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/70 text-xs sm:text-[13px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 shadow-2xs ${
                    msg.role === 'user'
                      ? 'bg-[var(--b2b-end)] text-white rounded-br-sm'
                      : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-sm'
                  }`}
                >
                  {renderMessageText(msg.content)}

                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {msg.sources.map((src) =>
                        src.url.startsWith('https://') ? (
                          <a
                            key={src.url}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200/70 text-[11px] font-semibold hover:bg-sky-100 transition-colors"
                          >
                            <span className="truncate max-w-[180px]">{src.title}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <Link
                            key={src.url}
                            href={src.url}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200/70 text-[11px] font-semibold hover:bg-sky-100 transition-colors"
                          >
                            <span className="truncate max-w-[180px]">{src.title}</span>
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Back-to-menu quick controls after answering */}
            {!showMenu && !isLoading && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {activeGroup && (
                  <button
                    type="button"
                    onClick={() => setShowMenu(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-[11px] font-bold cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Quay lại: {activeGroup.title}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setActiveGroupId(null);
                    setShowMenu(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-800 hover:bg-sky-100 text-[11px] font-bold cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Menu chính (18 kịch bản)</span>
                </button>
              </div>
            )}

            {/* Scripted Scenario Menu (Zero AI cost) */}
            {showMenu && !isLoading && (
              <div className="space-y-2 pt-1">
                {!activeGroup ? (
                  <div className="space-y-1.5">
                    {CHAT_SCENARIO_GROUPS.map((group) => (
                      <button
                        key={group.id}
                        type="button"
                        onClick={() => setActiveGroupId(group.id)}
                        className="w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#BEE1EC] hover:bg-[#EFF8FC] transition-colors cursor-pointer group"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#12586D] flex items-center gap-1.5">
                            <span>{group.title}</span>
                            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-sky-100 text-sky-800">
                              {group.items.length}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 truncate mt-0.5">
                            {group.subtitle}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#12586D] shrink-0" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 pb-1">
                      <button
                        type="button"
                        onClick={() => setActiveGroupId(null)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-[11px] font-bold cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Quay về menu chính</span>
                      </button>
                      <span className="text-[11px] font-bold text-[#12586D] truncate">
                        {activeGroup.title}
                      </span>
                    </div>

                    {activeGroup.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectScenario(item)}
                        className="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-[#BEE1EC] text-[#12586D] hover:bg-[#EFF8FC] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <span className="leading-snug">{item.question}</span>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {isLoading && (
              <div className="flex items-start">
                <div className="bg-white border border-slate-200/80 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-slate-500 text-xs flex items-center gap-1.5 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--button-middle)] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--button-middle)] animate-bounce [animation-delay:120ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--button-middle)] animate-bounce [animation-delay:240ms]" />
                  <span className="ml-1">Đang tra cứu dữ liệu Rocky Lens...</span>
                </div>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Composer (Free-text triggers AI) */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập câu hỏi riêng để AI trả lời..."
              aria-label="Nhập câu hỏi về Rocky Lens"
              className="flex-1 px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--button-middle)] focus:bg-white transition-all"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Gửi câu hỏi"
              className="button-primary p-2.5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Quick Logo Buttons aligned above Bitrix24 slot & Chat & Tư Vấn */}
      {!isOpen && (
        <div className="flex flex-col items-end gap-2.5 pr-1 mb-[74px]">
          {siteConfig.social.facebook && (
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              title="Facebook Rocky Lens"
              aria-label="Nhắn tin qua Facebook Rocky Lens"
              className="w-12 h-12 rounded-full ring-2 ring-white shadow-md hover:shadow-lg hover:scale-105 bg-[#1877F2] text-white flex items-center justify-center overflow-hidden transition-all active:scale-95"
            >
              <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
                <circle cx="24" cy="24" r="24" fill="#1877F2" />
                <path
                  fill="#FFFFFF"
                  d="M29.2 48V29.6h6.2l.9-7.2h-7.1v-4.6c0-2.1.6-3.5 3.6-3.5h3.8V7.9c-.7-.1-3-.3-5.6-.3-5.5 0-9.3 3.4-9.3 9.5v5.3h-6.2v7.2h6.2V48h7.5z"
                />
              </svg>
            </a>
          )}
          <a
            href={siteConfig.zalo.url}
            target="_blank"
            rel="noopener noreferrer"
            title="Zalo Rocky Lens"
            aria-label="Nhắn tin qua Zalo Rocky Lens"
            className="w-12 h-12 rounded-full ring-2 ring-white shadow-md hover:shadow-lg hover:scale-105 bg-[#0068FF] text-white flex items-center justify-center overflow-hidden transition-all active:scale-95"
          >
            <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
              <circle cx="24" cy="24" r="24" fill="#0068FF" />
              <path
                fill="#FFFFFF"
                d="M24 7C13.5 7 5 14.3 5 23.3c0 5.1 2.8 9.7 7.2 12.7L10.3 42l7.4-3.7c1.9.5 4 .8 6.3.8 10.5 0 19-7.3 19-16.3S34.5 7 24 7z"
              />
              <text
                x="24"
                y="28.5"
                textAnchor="middle"
                fill="#0068FF"
                fontSize="15.5"
                fontWeight="900"
                letterSpacing="-0.6"
                fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif"
              >
                Zalo
              </text>
            </svg>
          </a>
        </div>
      )}

      {/* Single Unified Floating Toggle Button */}
      <button
        data-seo-geo="ai-chat-fab"
        type="button"
        onClick={() => {
          const next = !isOpen;
          setIsOpen(next);
          setShowBitrixPrompt(false);
          if (next) {
            setTimeout(() => inputRef.current?.focus(), 60);
          }
        }}
        aria-label={isOpen ? 'Đóng trợ lý Rocky Lens' : 'Mở trợ lý Rocky Lens'}
        aria-expanded={isOpen}
        aria-hidden={!bitrixReady && !isOpen}
        tabIndex={bitrixReady || isOpen ? 0 : -1}
        className={`button-primary px-4 py-3 sm:px-5 sm:py-3.5 rounded-full shadow-xl hover:shadow-2xl transition-all duration-500 ease-out flex items-center gap-2 cursor-pointer active:scale-95 ${
          bitrixReady || isOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <MessageCircle className="w-5 h-5" />
        )}
        <span className="text-xs sm:text-sm font-bold">
          {isOpen ? 'Đóng Tư Vấn' : 'Tham khảo nhanh'}
        </span>
      </button>
    </div>
  );
}
