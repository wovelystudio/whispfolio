import Link from "next/link";
import { SectionLabel } from "@/components/ui";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    desc: "Perfect for exploring Wispfolio with your first project.",
    features: [
      "1 Active Project",
      "Inspiration Hub",
      "Progress Tracker",
      "Checklist",
      "Proof Wall",
      "Public Project Page",
      "Google Drive Connection",
    ],
    cta: "Get Started Free",
    highlight: false,
    popular: false,
  },
  {
    name: "Creator",
    price: "$5",
    period: "/month",
    desc: "For active creators juggling multiple projects.",
    features: [
      "10 Active Projects",
      "Custom Banner",
      "Analytics Dashboard",
      "Project Templates",
      "Advanced Inspiration Boards",
      "Everything in Free",
    ],
    cta: "Start Creator Plan",
    highlight: true,
    popular: true,
  },
  {
    name: "Studio",
    price: "$12",
    period: "/month",
    desc: "For teams building together.",
    features: [
      "Unlimited Projects",
      "Team Members",
      "Collaboration Tools",
      "Private Projects",
      "Priority Support",
      "Everything in Creator",
    ],
    cta: "Start Studio Plan",
    highlight: false,
    popular: false,
  },
  {
    name: "Pro",
    price: "$20",
    period: "/month",
    desc: "For power users and agencies with advanced needs.",
    features: [
      "Custom Domains",
      "Advanced Analytics",
      "Team Workspaces",
      "Branded Public Pages",
      "Early Access Features",
      "Everything in Studio",
    ],
    cta: "Go Pro",
    highlight: false,
    popular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-slate-50 relative overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(79,140,255,0.06) 0%, transparent 70%)" }}
      />
      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="flex flex-col items-center text-center mb-14">
          <SectionLabel>✦ Pricing</SectionLabel>
          <h2 className="text-slate-900 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Start free, grow at your pace
          </h2>
          <p className="text-slate-500 text-lg">No credit card required to get started.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-3xl border p-8 transition-all hover:shadow-[0_8px_32px_rgba(79,140,255,0.15)] ${
                p.popular
                  ? "border-[#4F8CFF] shadow-[0_8px_32px_rgba(79,140,255,0.18)] -translate-y-2"
                  : "border-slate-200 bg-white hover:-translate-y-1"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                  ⭐ Most Popular
                </div>
              )}

              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {p.name}
              </div>
              <div className="flex items-end gap-0.5 mb-1">
                <span className="text-4xl font-extrabold text-slate-900"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {p.price}
                </span>
                <span className="text-slate-500 text-sm mb-1">{p.period}</span>
              </div>
              <p className="text-slate-500 text-sm mb-5">{p.desc}</p>

              <Link
                href="/dashboard"
                className={`block text-center w-full py-2.5 rounded-full text-sm font-semibold transition-all mb-6 ${
                  p.highlight
                    ? "bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] text-white shadow-[0_4px_14px_rgba(79,140,255,0.35)] hover:shadow-[0_8px_24px_rgba(79,140,255,0.45)]"
                    : "border border-[#4F8CFF] text-[#4F8CFF] hover:bg-[#EFF6FF]"
                }`}
              >
                {p.cta}
              </Link>

              <ul className="space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="text-[#4F8CFF] font-bold mt-0.5">✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
