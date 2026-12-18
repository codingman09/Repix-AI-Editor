import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Scissors,
  FileStack,
  Maximize2,
  ChevronDown,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const SUITE_TOOLS = [
  {
    icon: Scissors,
    credits: "1 Credit",
    badgeClass: "bg-primary/20 text-primary-container border-primary/40",
    title: "AI Background Remover",
    desc: "Instant subject isolation with interactive before/after slider and transparent PNG export.",
  },
  {
    icon: FileStack,
    credits: "2 Credits",
    badgeClass: "bg-secondary/20 text-secondary-container border-secondary/40",
    title: "Universal Image Converter",
    desc: "Batch convert JPG, PNG, WebP, AVIF, BMP, TIFF, GIF, HEIC up to 100 MB per file.",
  },
  {
    icon: Maximize2,
    credits: "2 Credits",
    badgeClass: "bg-tertiary/20 text-tertiary-container border-tertiary/40",
    title: "Image Resizer & Compressor",
    desc: "Pixel-exact dimensions, social presets, aspect-ratio lock, and smart file size reduction.",
  },
];

const STEPS = [
  {
    badge: "Step 1 · Create Account",
    badgeClass: "bg-primary-container text-primary-onContainer",
    title: "Sign up & get 30 free credits",
    desc: "Sign in with Google or email. Your dashboard opens with 30 credits ready to use immediately.",
  },
  {
    badge: "Step 2 · Pick Any Tool",
    badgeClass: "bg-secondary-container text-secondary-onContainer",
    title: "Upload & process in the cloud",
    desc: "Drag and drop images up to 100 MB. Credits are only deducted on successful processing.",
  },
  {
    badge: "Step 3 · Compare & Export",
    badgeClass: "bg-tertiary-container text-tertiary-onContainer",
    title: "Download & keep full history",
    desc: "Inspect before/after previews, download individual or batch ZIP files, and re-edit anytime.",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: "₹99",
    desc: "Essential tools for everyday creators and students.",
    popular: false,
  },
  {
    name: "Pro",
    price: "₹249",
    desc: "Medium-tier power for sellers, marketers & developers.",
    popular: true,
  },
  {
    name: "Premium",
    price: "₹499",
    desc: "Full studio suite with maximum upload and priority speed.",
    popular: false,
  },
];

const FAQS = [
  {
    q: "How does the default 30-credit system work?",
    a: "Every new REPIX account receives 30 credits by default. AI Background Removal deducts 1 credit; Image Resizer, Compressor, Filters, and Universal Converter deduct 2 credits; advanced AI studio tools (Object Remover, Enhancer, Background Generator, Social Media Studio) deduct 3 credits.",
  },
  {
    q: "Which formats does the Universal Image Converter support?",
    a: "JPG/JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, and HEIC/HEIF up to 100 MB per file.",
  },
  {
    q: "Can I see my dashboard immediately after signing up?",
    a: "Yes. Visitors first land on this overview page to explore tools and pricing; once you sign in with Google or create an account, you are taken straight to your User Dashboard.",
  },
  {
    q: "Are credits deducted if an upload or conversion fails?",
    a: "No. Credits are only deducted when processing succeeds.",
  },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-1 text-xs font-semibold text-primary-onContainer">
              <Sparkles className="h-3.5 w-3.5" /> 30 Free Credits on Sign Up · No Card Required
            </span>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.1]">
              Studio-grade AI image editing in your browser.
            </h1>
            <p className="mt-5 text-base text-ink-muted leading-relaxed">
              Remove backgrounds, convert between 22 image formats up to 100 MB, resize for social media, compress without losing crispness, and design posts—all in one fast SaaS workspace.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition"
              >
                Start Editing Free <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-lg border border-ink-border bg-canvas-surface px-6 py-3 text-sm font-semibold text-ink hover:bg-canvas-low transition"
              >
                Explore Features
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-ink-border pt-6">
              <div>
                <p className="font-display text-lg font-bold text-ink font-mono">1–3 Credits</p>
                <p className="text-xs text-ink-muted">Transparent per-task cost</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-ink font-mono">100 MB</p>
                <p className="text-xs text-ink-muted">Max Universal Converter upload</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-ink font-mono">22 Formats</p>
                <p className="text-xs text-ink-muted">JPG, PNG, WebP, AVIF, HEIC</p>
              </div>
            </div>
          </div>

          {/* Right Before/After Preview Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-ink-border bg-canvas-surface p-4 shadow-sm">
              <div className="grid grid-cols-2 gap-3">
                <div className="relative overflow-hidden rounded-xl bg-canvas-low aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
                    alt="Original headphones"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded bg-sidebar/85 px-2 py-0.5 text-[11px] font-mono text-white">
                    Original
                  </span>
                </div>
                <div className="relative overflow-hidden rounded-xl checkerboard-bg aspect-square border border-ink-border">
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
                    alt="AI Cutout"
                    className="h-full w-full object-contain p-4"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded bg-primary px-2 py-0.5 text-[11px] font-mono text-white">
                    AI Cutout · 1 Credit
                  </span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs font-mono text-ink-muted px-1">
                <span>ClearBackdrop AI + Cloudinary CDN</span>
                <span className="text-success font-semibold">Processed in 1.4s</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Studio Suite Section */}
      <section id="features" className="bg-sidebar text-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block rounded-full bg-primary/20 border border-primary/40 px-3 py-1 text-xs font-semibold text-primary-container">
                Complete Studio Suite
              </span>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold">
                Everything you need to ship visuals faster
              </h2>
              <p className="mt-2 text-sm text-sidebar-muted max-w-2xl">
                Replace five disconnected single-purpose websites with one unified studio. Every user starts with 30 credits and clear per-tool pricing.
              </p>
            </div>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-white hover:bg-primary-hover transition self-start"
            >
              View Plans · From ₹99/mo <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SUITE_TOOLS.map((t) => (
              <div
                key={t.title}
                className="rounded-xl border border-sidebar-border bg-sidebar-surface p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary-container">
                    <t.icon className="h-5 w-5" />
                  </div>
                  <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-mono font-semibold ${t.badgeClass}`}>
                    {t.credits}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-base font-semibold text-white">{t.title}</h3>
                <p className="mt-2 text-sm text-sidebar-muted leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Workflow */}
      <section id="how-it-works" className="bg-[#F4F0F2] py-16 lg:py-20 border-b border-ink-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-block rounded-full bg-secondary-container px-3 py-1 text-xs font-semibold text-secondary-onContainer">
            Simple 3-Step Workflow
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-ink">
            How REPIX works in 3 steps
          </h2>
          <p className="mt-1 text-sm text-ink-muted">From sign-up to production-ready asset in under 30 seconds.</p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.badge} className="rounded-xl border border-ink-border bg-canvas-surface p-6">
                <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-mono font-semibold ${s.badgeClass}`}>
                  {s.badge}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-20">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
          Transparent plans for every workflow
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Every new account starts with 30 free credits. Upgrade anytime via Razorpay.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl border bg-canvas-surface p-6 flex flex-col justify-between ${
                p.popular ? "border-primary ring-1 ring-primary" : "border-ink-border"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-ink">{p.name}</h3>
                  {p.popular && (
                    <span className="rounded-full bg-primary-container px-2.5 py-0.5 text-[11px] font-semibold text-primary-onContainer">
                      Most Popular
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-bold text-ink">{p.price}</span>
                  <span className="text-xs text-ink-muted">/ month</span>
                </div>
                <p className="mt-3 text-xs text-ink-muted">{p.desc}</p>
              </div>
              <Link
                to="/pricing"
                className={`mt-6 block w-full rounded-lg py-2.5 text-center text-sm font-semibold transition ${
                  p.popular
                    ? "bg-primary text-white hover:bg-primary-hover"
                    : "border border-ink-border text-ink hover:bg-canvas-low"
                }`}
              >
                Choose {p.name}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-ink-border bg-canvas-surface py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Frequently asked questions
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Everything you need to know about credits, formats, and security.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="rounded-xl border border-ink-border bg-canvas p-4">
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between text-left text-sm font-semibold text-ink"
                  >
                    <span className="flex items-center gap-2">
                      {isOpen ? <ChevronDown className="h-4 w-4 text-primary" /> : <ChevronRight className="h-4 w-4 text-ink-muted" />}
                      {item.q}
                    </span>
                  </button>
                  {isOpen && <p className="mt-2.5 pl-6 text-xs leading-relaxed text-ink-muted">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
