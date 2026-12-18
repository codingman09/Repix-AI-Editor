import { useState } from "react";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";

const QUICK_QUESTIONS = [
  "How does the 30-credit system work?",
  "What formats does Universal Converter support?",
  "What are the pricing plans?",
  "How does AI Background Remover work?",
];

function getBotReply(input) {
  const q = input.toLowerCase();
  if (q.includes("credit") || q.includes("30")) {
    return "Every new REPIX account starts with 30 free credits. AI Background Removal uses 1 credit; Resizer, Compressor, Filters, and Universal Converter use 2 credits; advanced AI tools (Object Remover, Enhancer, BG Generator, Design Studio) use 3 credits. Failed uploads never deduct credits.";
  }
  if (q.includes("format") || q.includes("convert") || q.includes("100")) {
    return "Our Universal Image Converter supports JPG/JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, and HEIC/HEIF—up to 100 MB per file with batch conversion and Download All.";
  }
  if (q.includes("price") || q.includes("plan") || q.includes("starter") || q.includes("pro") || q.includes("premium")) {
    return "We offer Starter (₹99/mo), Pro (₹249/mo, Most Popular), and Premium (₹499/mo) plans via Razorpay, plus 30 free credits on sign-up.";
  }
  if (q.includes("background") || q.includes("bg") || q.includes("remove")) {
    return "REPIX AI Background Remover isolates subjects in seconds with an interactive before-and-after comparison slider and transparent PNG download.";
  }
  if (q.includes("studio") || q.includes("social") || q.includes("instagram") || q.includes("youtube")) {
    return "Social Media Design Studio includes ready-to-export presets for Instagram Post, Instagram Story, YouTube Thumbnail, LinkedIn Post, Facebook Cover, and Pinterest Pin.";
  }
  return "I can help with REPIX credits, pricing plans (Starter ₹99, Pro ₹249, Premium ₹499), Universal Image Converter (up to 100 MB), and our AI editing tools. What would you like to know?";
}

export default function RepixAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm the REPIX Assistant. Ask me anything about credits, supported formats, AI tools, or pricing.",
    },
  ]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getBotReply(trimmed);
    setMessages((prev) => [...prev, { role: "user", text: trimmed }, { role: "bot", text: reply }]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl border border-ink-border bg-canvas-surface shadow-xl overflow-hidden flex flex-col">
          <div className="flex items-center justify-between bg-sidebar px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary">
                <Sparkles className="h-3.5 w-3.5 text-white" />
              </span>
              <span className="font-display text-xs font-bold tracking-wide uppercase">REPIX Assistant</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-sidebar-muted hover:text-white" aria-label="Close chat">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-72 overflow-y-auto p-4 space-y-3 bg-canvas text-xs">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 leading-relaxed ${
                    m.role === "user"
                      ? "bg-primary text-white"
                      : "border border-ink-border bg-canvas-surface text-ink"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-ink-border bg-canvas-surface p-2.5 flex flex-wrap gap-1.5">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="rounded-full border border-ink-border bg-canvas-low px-2.5 py-1 text-[10px] font-medium text-ink hover:border-primary"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-ink-border bg-canvas-surface p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about REPIX..."
              className="flex-1 rounded-lg border border-ink-border bg-canvas px-3 py-1.5 text-xs focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white hover:bg-primary-hover"
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2.5 rounded-full bg-sidebar px-4 py-2.5 text-xs font-display font-bold tracking-wide text-white shadow-lg border border-sidebar-border hover:bg-sidebar-surface transition"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary">
          <MessageSquare className="h-3.5 w-3.5 text-white" />
        </span>
        REPIX ASSISTANT
      </button>
    </div>
  );
}
