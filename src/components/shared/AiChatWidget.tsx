'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { MessageCircle, X, Send, Sparkles, RotateCcw, ExternalLink } from 'lucide-react';

interface SourceLink {
  title: string;
  url: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: SourceLink[];
}

const FALLBACK_REPLY = 'hệ thống đang bận, vui lòng thử lại sau';

const INITIAL_GREETING: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Xin chào! Tôi là trợ lý AI của Rocky Lens. Tôi chỉ trả lời các thông tin có trên website về sản phẩm tròng kính, bảng giá niêm yết, công nghệ quang học, dịch vụ Lab RX và chính sách đối tác B2B.',
};

interface PresetQA {
  question: string;
  answer: string;
  sources: SourceLink[];
}

const PRESET_QA: PresetQA[] = [
  {
    question: 'Giá tròng chống ánh sáng xanh BlueCut 1.56?',
    answer:
      '**Rocky BlueCut UV420 Pure Clear (1.56)** có giá bán lẻ niêm yết (đã gồm công cắt mài):\n• **1.56 ASP BlueCut (Độ chuẩn):** 560.000 ₫\n• **1.56 ASP BlueCut (Loạn cao):** 660.000 ₫\nNgoài ra có **1.61 MR8 ASP BlueCut Luxury** (1.238.000 ₫), **1.67 ASP BlueCut** (1.228.000 ₫) hoặc dòng **1.61 ASP Smart BlueControl** (886.000 ₫). Bảo hành lớp phủ 24 tháng.',
    sources: [
      { title: 'Rocky BlueCut UV420', url: '/trong-kinh/rocky-156-bluecut-shmc/' },
      { title: 'Bảng giá Catalogue', url: '/trong-kinh/' },
    ],
  },
  {
    question: 'Cận 5 độ nên chọn chiết suất nào?',
    answer:
      'Với độ cận **5 độ (-5.00D)**, bạn nên chọn:\n• **Chiết suất 1.60 / 1.61 MR-8** (chỉ số Abbe **41**, mỏng nhẹ hơn ~20–25% so với 1.56, phôi Mitsui dẻo dai hợp cả gọng khoan).\n• **Chiết suất 1.67 Aspheric** (mỏng nhẹ hơn ~30–35%, tối ưu thẩm mỹ nếu chọn gọng bản lớn).',
    sources: [
      { title: 'So sánh chiết suất 1.56 - 1.74', url: '/blog/so-sanh-chiet-suat-trong-kinh/' },
      { title: 'Rocky 1.60 MR-8 Aspheric', url: '/trong-kinh/rocky-160-mr8-aspheric/' },
    ],
  },
  {
    question: 'Tròng lái xe ban đêm DriveShield có gì nổi bật?',
    answer:
      '**Rocky DriveShield Ruby AR** chuyên dụng cho lái xe đêm & trời mưa:\n• Giảm quầng chói đèn pha LED đối diện, tăng độ tương phản vạch đường & biển báo.\n• Phủ **Ruby AR Multi-Matrix** & siêu trượt nước lá sen góc **>115°**.\n• Giá niêm yết: **1.56 ASP** (1.000.000 ₫) và **1.61 MR8 ASP** (1.696.000 ₫).',
    sources: [
      { title: 'Rocky DriveShield', url: '/trong-kinh/rocky-driveshield-night-vision/' },
      { title: 'Công nghệ DriveShield', url: '/blog/cong-nghe-kinh-lai-xe-driveshield/' },
    ],
  },
  {
    question: 'Thời gian gia công Lab RX & chính sách bảo hành?',
    answer:
      '• **Lab RX Freeform (CanRx):** hoàn thiện trong **24h – 48h**, nhận độ cầu **-20.00D đến +10.00D**, loạn đến **-6.00D**, lăng kính Prism đến **10Δ**, dung sai **< 0.01D**.\n• **Bảo hành chính hãng:** 24 tháng đối với lớp váng phủ Nano SHMC từ **Công ty TNHH Tầm Nhìn Sáng Việt Nam**. Hotline/Zalo: **0933 102 653**.',
    sources: [
      { title: 'Trung tâm Lab RX', url: '/rx-lab/' },
      { title: 'Bảo mật & Bảo hành 24 tháng', url: '/chinh-sach-bao-mat/' },
    ],
  },
];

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
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const listEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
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
    setInput('');

    const preset = PRESET_QA.find((p) => p.question === clean);
    if (preset) {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: preset.answer,
          sources: preset.sources,
        },
      ]);
      return;
    }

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
                (s as SourceLink).url.startsWith('/')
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
    void sendMessage(input);
  };

  const handleReset = () => {
    if (isLoading) return;
    setMessages([INITIAL_GREETING]);
    setInput('');
    inputRef.current?.focus();
  };

  return (
    <div className="fixed bottom-28 right-5 z-40 flex flex-col items-end gap-3">
      {isOpen && (
        <section
          data-seo-geo="ai-rag-widget"
          role="dialog"
          aria-label="Trợ lý AI Rocky Lens"
          className="w-[calc(100vw-2rem)] sm:w-[390px] max-h-[70vh] bg-white rounded-2xl shadow-2xl border border-[var(--color-border)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="b2b-gradient text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[var(--button-start)]" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold truncate">Trợ Lý AI Rocky Lens</div>
                <div className="text-[11px] text-cyan-100/90 truncate">
                  Chỉ trả lời theo dữ liệu trên website
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Làm mới hội thoại"
                aria-label="Làm mới hội thoại"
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

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/70 text-xs sm:text-[13px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 shadow-2xs ${
                    msg.role === 'user'
                      ? 'bg-[var(--b2b-end)] text-white rounded-br-sm'
                      : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-sm'
                  }`}
                >
                  {renderMessageText(msg.content)}

                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {msg.sources.map((src) => (
                        <Link
                          key={src.url}
                          href={src.url}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200/70 text-[11px] font-semibold hover:bg-sky-100 transition-colors"
                        >
                          <span className="truncate max-w-[180px]">{src.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {messages.length === 1 && !isLoading && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {PRESET_QA.map((item) => (
                  <button
                    key={item.question}
                    type="button"
                    onClick={() => void sendMessage(item.question)}
                    className="text-left text-[11px] font-semibold px-2.5 py-1.5 rounded-xl bg-white border border-[#BEE1EC] text-[#12586D] hover:bg-[#EFF8FC] transition-colors cursor-pointer"
                  >
                    {item.question}
                  </button>
                ))}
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

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={600}
              disabled={isLoading}
              placeholder="Hỏi về tròng kính, bảng giá, Lab RX..."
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

      {/* Floating Toggle Button */}
      <button
        data-seo-geo="ai-chat-fab"
        type="button"
        onClick={() => {
          const next = !isOpen;
          setIsOpen(next);
          if (next) {
            setTimeout(() => inputRef.current?.focus(), 60);
          }
        }}
        aria-label={isOpen ? 'Đóng trợ lý AI Rocky Lens' : 'Mở trợ lý AI Rocky Lens'}
        aria-expanded={isOpen}
        className="button-primary px-4 py-3 sm:px-5 sm:py-3.5 rounded-full shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 cursor-pointer active:scale-95"
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <MessageCircle className="w-5 h-5" />
        )}
        <span className="text-xs sm:text-sm font-bold">
          {isOpen ? 'Đóng Chat AI' : 'Chat với AI'}
        </span>
      </button>
    </div>
  );
}
