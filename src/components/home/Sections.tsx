import Link from "next/link";
import { SectionLabel } from "@/components/ui";

/* ─── Stats ─── */
const stats = [
  { value: "10,000+", label: "Creators" },
  { value: "25,000+", label: "Projects Launched" },
  { value: "100,000+", label: "Milestones Tracked" },
  { value: "2M+", label: "Updates Shared" },
];

export function StatsSection() {
  return (
    <section className="border-t border-b border-slate-100 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center">
          {stats.map((s, i) => (
            <div key={s.label} className="flex items-center">
              <div className="text-center px-10 py-4">
                <div className="gradient-text font-extrabold text-3xl block"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {s.value}
                </div>
                <div className="text-slate-500 text-sm mt-0.5">{s.label}</div>
              </div>
              {i < stats.length - 1 && (
                <div className="w-px h-12 bg-slate-200 hidden sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Features ─── */
const features = [
  {
    icon: "💡",
    title: "Inspiration Hub",
    desc: "Discover and save references, designs, and ideas from Dribbble, Behance, Product Hunt, and across the web. Keep all your creative fuel in one place.",
    tags: ["Web Clips", "Moodboards", "Notes"],
    span: "md:col-span-2",
    highlight: true,
  },
  {
    icon: "📈",
    title: "Progress Tracker",
    desc: "Visualize your project growth with milestone timelines and completion percentages.",
    tags: [],
    span: "",
  },
  {
    icon: "🗂️",
    title: "Asset Library",
    desc: "Organize files directly from your Google Drive, OneDrive, or Dropbox — no reuploading.",
    tags: [],
    span: "",
  },
  {
    icon: "📸",
    title: "Proof Wall",
    desc: "Document your journey with updates, screenshots, and achievements that build your public record.",
    tags: [],
    span: "",
  },
  {
    icon: "🌐",
    title: "Public Project Pages",
    desc: "Share a beautiful project page with followers who can track your journey in real time — from idea to launch.",
    tags: [],
    span: "md:col-span-2",
    cta: true,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-14">
          <SectionLabel>✦ Features</SectionLabel>
          <h2 className="text-slate-900 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Everything you need to grow a project
          </h2>
          <p className="text-slate-500 max-w-lg text-lg">
            One platform for every stage — from the first idea to the public launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className={`rounded-3xl border p-8 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(79,140,255,0.15)] hover:-translate-y-1 ${f.span} ${
                f.highlight
                  ? "bg-gradient-to-br from-[#EFF6FF] to-white border-[#DBEAFE]"
                  : "bg-white border-slate-200"
              } ${f.cta ? "flex items-center gap-8" : ""}`}
            >
              <div className={f.cta ? "flex-1" : ""}>
                <span className="text-3xl block mb-4">{f.icon}</span>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {f.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                {f.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {f.tags.map((t) => (
                      <span key={t} className="bg-[#EFF6FF] text-[#4F8CFF] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                {f.cta && (
                  <Link
                    href="/project"
                    className="inline-flex items-center mt-4 text-sm font-semibold text-[#4F8CFF] bg-[#EFF6FF] border border-[#DBEAFE] rounded-full px-4 py-1.5 hover:bg-[#DBEAFE] transition-all"
                  >
                    See an example →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ─── */
const steps = [
  { num: "01", icon: "🌱", title: "Capture Inspiration", desc: "Save references, ideas, and designs from anywhere on the web." },
  { num: "02", icon: "🔨", title: "Build Your Project", desc: "Organize assets, set milestones, and create your project structure." },
  { num: "03", icon: "📊", title: "Track Progress", desc: "Log updates, complete tasks, and watch your Proof Wall grow." },
  { num: "04", icon: "🌍", title: "Share Your Journey", desc: "Publish your project page and build a following as you grow." },
  { num: "05", icon: "🚀", title: "Launch", desc: "Ship your project with a documented history the world can see." },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-14">
          <SectionLabel>✦ How It Works</SectionLabel>
          <h2 className="text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            From seed to launch in 5 steps
          </h2>
        </div>

        <div className="flex flex-wrap items-start justify-center gap-0">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-start">
              <div className="flex flex-col items-center text-center max-w-[160px] px-4 py-6">
                <div className="text-[#8EC5FF] text-xs font-bold tracking-widest mb-2">{s.num}</div>
                <div className="w-16 h-16 bg-white border-2 border-[#DBEAFE] rounded-full flex items-center justify-center text-2xl shadow-md mb-3">
                  {s.icon}
                </div>
                <h4 className="text-sm font-bold mb-1.5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {s.title}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="w-8 md:w-12 h-0.5 bg-gradient-to-r from-[#DBEAFE] to-[#8EC5FF] mt-[46px] flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
const testimonials = [
  {
    text: "Wispfolio turned my scattered Notion pages and Drive folders into a beautiful project story. My followers love watching Skybound Isles evolve!",
    name: "CloudForge Studio",
    role: "Indie Game Dev",
    gradient: "from-[#4F8CFF] to-[#8EC5FF]",
    initial: "C",
    featured: false,
  },
  {
    text: "The Inspiration Hub alone is worth it. I save references from everywhere and they're organized exactly where I need them. My design process is 10x smoother.",
    name: "Aria Moon",
    role: "UI Designer & Creator",
    gradient: "from-[#F472B6] to-[#FBBF24]",
    initial: "A",
    featured: true,
  },
  {
    text: "I went from 0 to 400 followers just by sharing my app's build journey on Wispfolio. The Public Page made my project look way more legitimate to investors.",
    name: "Dev Sharma",
    role: "Indie Developer",
    gradient: "from-[#34D399] to-[#4F8CFF]",
    initial: "D",
    featured: false,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-14">
          <SectionLabel>✦ Creators Love Wispfolio</SectionLabel>
          <h2 className="text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Real journeys, real results
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className={`rounded-3xl border p-8 transition-all hover:shadow-[0_8px_32px_rgba(79,140,255,0.15)] hover:-translate-y-1 ${
                t.featured
                  ? "border-[#4F8CFF] bg-gradient-to-br from-[#EFF6FF] to-white shadow-md"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="text-[#F59E0B] mb-4">★★★★★</div>
              <p className="text-slate-600 italic text-sm leading-relaxed mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold bg-gradient-to-br ${t.gradient}`}>
                  {t.initial}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-800">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
