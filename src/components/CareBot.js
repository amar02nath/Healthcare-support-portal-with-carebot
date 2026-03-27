import { useEffect, useRef, useState } from "react";

export default function CareBot({ t, faqs }) {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: "bot", text: "Hi, how can I help you?" },
  ]);
  const [faqOptions, setFaqOptions] = useState(faqs || []);
  const containerRef = useRef(null);
  const replyTimeoutRef = useRef(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!isChatOpen) return;
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [chatMessages, isChatOpen]);

  useEffect(() => {
    setFaqOptions(faqs || []);
  }, [faqs]);

  useEffect(() => {
    if (!isChatOpen) return;

    const handlePointerDown = (event) => {
      const node = containerRef.current;
      if (!node) return;
      if (node.contains(event.target)) return;
      setIsChatOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isChatOpen]);

  const handleFaqSelect = (faq) => {
    if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);

    setChatMessages((prev) => [...prev, { role: "user", text: faq.q }]);
    setChatMessages((prev) => [...prev, { role: "typing", text: "" }]);
    setFaqOptions([]);

    replyTimeoutRef.current = setTimeout(() => {
      setChatMessages((prev) => {
        const withoutTyping = prev.filter((m) => m.role !== "typing");
        return [...withoutTyping, { role: "bot", text: faq.a }];
      });
      setFaqOptions(Array.isArray(faq.followups) ? faq.followups : faqs || []);
      replyTimeoutRef.current = null;
    }, 900);
  };

  return (
    <div ref={containerRef} className="fixed bottom-5 right-5 z-50">
      {!isChatOpen ? (
        <div className="pointer-events-none absolute bottom-3 right-16 w-56 animate-pulse">
          <div className="relative rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            <span className="font-semibold text-slate-900 dark:text-white">
              {t("careBot")}
            </span>
            ,<br />
            {t("careBotBubble").replace("I’m CareBot, ", "").replace("मैं CareBot हूँ, ", "")}
            <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rotate-45 border-r border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
          </div>
        </div>
      ) : null}

      {isChatOpen ? (
        <div className="absolute bottom-16 right-0 w-[22rem] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {t("careBot")}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-300">
                {t("pretrainedReplies")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsChatOpen(false)}
              className="rounded-lg px-2 py-1 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label="Close chatbot"
            >
              ✕
            </button>
          </div>

          <div className="carebot-scroll max-h-64 space-y-3 overflow-auto px-4 py-3">
            {chatMessages.map((m, idx) => (
              <div
                key={`${m.role}-${idx}`}
                className={
                  m.role === "user"
                    ? "ml-auto w-fit max-w-[85%] rounded-2xl bg-teal-700 px-3 py-2 text-sm text-white"
                    : m.role === "typing"
                      ? "mr-auto w-fit max-w-[85%] rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                      : "mr-auto w-fit max-w-[85%] rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                }
              >
                {m.role === "typing" ? (
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.25s] dark:bg-slate-300" />
                    <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.125s] dark:bg-slate-300" />
                    <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce dark:bg-slate-300" />
                  </div>
                ) : (
                  m.text
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
            <p className="mb-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              {t("selectFaq")}
            </p>
            <div className="carebot-scroll max-h-32 overflow-auto pr-1 sm:max-h-36">
              <div className="flex flex-wrap gap-2">
                {faqOptions.map((f) => (
                  <button
                    key={f.q}
                    type="button"
                    onClick={() => handleFaqSelect(f)}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                    title={f.q}
                  >
                    {f.q}
                  </button>
                ))}
              </div>
            </div>

            {faqOptions !== faqs && (faqs || []).length > 0 ? (
              <button
                type="button"
                onClick={() => setFaqOptions(faqs || [])}
                className="mt-3 text-xs font-medium text-teal-700 hover:underline dark:text-teal-300"
              >
                Back to FAQs
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setIsChatOpen((v) => !v)}
        className={
          "inline-flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition hover:bg-teal-800 " +
          (isChatOpen ? "bg-teal-800" : "bg-teal-700")
        }
        aria-label="Open chatbot"
        title="Chatbot"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 11.5a8.5 8.5 0 01-8.5 8.5H8l-5 2 2-5v-5.5A8.5 8.5 0 1116.8 6.2"
          />
        </svg>
      </button>
    </div>
  );
}

