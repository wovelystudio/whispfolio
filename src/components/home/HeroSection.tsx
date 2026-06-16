import Link from "next/link";
import WispMascot from "./WispMascot";

const floatCards = [
  { icon: "💡", label: "Inspiration Hub", pos: "top-10 left-0", anim: "animate-card-float-1" },
  { icon: "📈", label: "Progress Tracker", pos: "top-10 right-0", anim: "animate-card-float-2" },
  { icon: "🗂️", label: "Asset Library", pos: "bottom-20 left-0", anim: "animate-card-float-3" },
  { icon: "🚀", label: "Launch Ready", pos: "bottom-16 right-0", anim: "animate-card-float-4" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28 min-h-[88vh] flex items-center">
      {/* BG orbs */}
      <div className="absolute -top-40 -right-20 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(79,140,255,0.16) 0%, rgba(142,197,255,0.05) 60%, transparent 80%)" }} />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-50 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(79,140,255,0.14) 0%, transparent 70%)" }} />

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full">
        {/* Left */}
        <div>
          <div className="inline-flex items-center gap-1.5 bg-[#EFF6FF] border border-[#DBEAFE] text-[#4F8CFF] rounded-full px-4 py-1.5 text-xs font-bold mb-6">
            ✨ The platform for makers & creators
          </div>

          <h1
            className="leading-[1.08] mb-5 text-slate-900"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Capture Inspiration.<br />
            Grow Projects.<br />
            <span className="gradient-text">Share Journeys.</span>
          </h1>

          <p className="text-slate-500 text-lg max-w-md leading-relaxed mb-8">
            Wispfolio helps creators transform ideas into real projects while documenting
            and sharing their progress with the world — from first spark to launch day.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] shadow-[0_4px_20px_rgba(79,140,255,0.4)] hover:shadow-[0_8px_32px_rgba(79,140,255,0.5)] hover:-translate-y-0.5 transition-all"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              🫧 Start Your Wispfolio
            </Link>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold text-[#4F8CFF] bg-[#EFF6FF] border border-[#DBEAFE] hover:bg-[#DBEAFE] transition-all"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Explore Projects
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-3 mt-6">
            <div className="flex">
              {["#F472B6", "#34D399", "#60A5FA", "#FBBF24"].map((c, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-white -ml-2 first:ml-0"
                  style={{ background: c, opacity: 0.85 }}
                />
              ))}
            </div>
            <span className="text-sm text-slate-500">
              Trusted by <strong className="text-slate-700">10,000+</strong> creators worldwide
            </span>
          </div>
        </div>

        {/* Right: Mascot + floating cards */}
        <div className="relative flex items-center justify-center h-[440px]">
          <WispMascot size={200} />
          {floatCards.map((c) => (
            <div
              key={c.label}
              className={`absolute glass shadow-[0_4px_16px_rgba(79,140,255,0.12)] rounded-2xl px-4 py-2.5 flex items-center gap-2 text-sm font-semibold text-slate-700 ${c.pos} ${c.anim}`}
            >
              <span>{c.icon}</span> {c.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
