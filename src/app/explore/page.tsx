import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Badge, SectionLabel } from "@/components/ui";
import Link from "next/link";

const categories = ["All", "🎮 Game Dev", "🎨 Design", "🌐 Web Dev", "📱 Mobile", "🎵 Music", "📚 Writing", "🚀 Startup"];

const projects = [
  { name: "Skybound Isles", creator: "CloudForge Studio", category: "Game Dev", desc: "An open-world fantasy adventure game set among floating islands.", pct: 68, followers: "1,247", emoji: "🎮", gradient: "from-[#1E3A6E] to-[#4F8CFF]", status: "In Development", featured: true, href: "/project" },
  { name: "Portfolio v3", creator: "Aria Moon", category: "Design", desc: "A clean and minimal portfolio site showcasing UI/UX work.", pct: 92, followers: "342", emoji: "🎨", gradient: "from-[#6D28D9] to-[#8B5CF6]", status: "Live" },
  { name: "NoteFlow App", creator: "Dev Sharma", category: "Web Dev", desc: "A beautiful note-taking web app with AI summarization.", pct: 55, followers: "189", emoji: "📝", gradient: "from-[#0F766E] to-[#34D399]", status: "In Development" },
  { name: "Chroma UI Kit", creator: "Lin Chen", category: "Design", desc: "A comprehensive design system for modern SaaS products.", pct: 78, followers: "421", emoji: "🖌️", gradient: "from-[#F472B6] to-[#FBBF24]", status: "In Development" },
  { name: "Cosmic Beats", creator: "Fatima Zahra", category: "Music", desc: "An album journey — 12 tracks composed and produced from scratch.", pct: 40, followers: "98", emoji: "🎵", gradient: "from-[#4F8CFF] to-[#8EC5FF]", status: "In Progress" },
  { name: "LaunchKit", creator: "Noah Smith", category: "Startup", desc: "An open-source toolkit for shipping SaaS products fast.", pct: 85, followers: "673", emoji: "🚀", gradient: "from-[#EF4444] to-[#F97316]", status: "Beta" },
];

export default function ExplorePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#EFF6FF] to-white py-16 border-b border-slate-200">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(79,140,255,0.12) 0%, transparent 70%)" }} />
          <div className="max-w-6xl mx-auto px-6 text-center">
            <SectionLabel>✦ Explore</SectionLabel>
            <h1 className="text-slate-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Discover Projects & Journeys
            </h1>
            <p className="text-slate-500 text-lg max-w-xl mx-auto mb-8">
              Follow creators as they build in public — from first spark to launch day.
            </p>
            <div className="relative max-w-md mx-auto">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
              <input
                placeholder="Search projects, creators, or categories..."
                className="w-full border border-slate-200 rounded-full py-3 pl-11 pr-5 text-sm outline-none focus:border-[#4F8CFF] shadow-sm"
              />
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-10">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((c, i) => (
              <button
                key={c}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  i === 0
                    ? "text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] shadow-md"
                    : "text-slate-600 bg-white border border-slate-200 hover:border-[#4F8CFF] hover:text-[#4F8CFF]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Featured */}
          <div className="mb-10">
            <h2 className="font-bold text-lg mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              ⭐ Featured Projects
            </h2>
            {projects.filter((p) => p.featured).map((p) => (
              <Link key={p.name} href={p.href || "#"}>
                <div className="rounded-3xl border border-[#4F8CFF] bg-gradient-to-r from-[#EFF6FF] to-white p-1 hover:shadow-[0_8px_32px_rgba(79,140,255,0.2)] transition-all">
                  <div className="flex gap-0 overflow-hidden rounded-2xl">
                    <div className={`w-40 flex items-center justify-center text-5xl bg-gradient-to-br ${p.gradient} flex-shrink-0`}>
                      {p.emoji}
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <Badge variant="blue" className="mb-2">{p.category}</Badge>
                          <h3 className="font-bold text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{p.name}</h3>
                          <div className="text-sm text-slate-400">by {p.creator}</div>
                        </div>
                        <Badge variant="green">{p.status}</Badge>
                      </div>
                      <p className="text-slate-600 text-sm mt-2 mb-4">{p.desc}</p>
                      <div className="flex items-center gap-6">
                        <div className="flex-1">
                          <div className="flex justify-between text-xs text-slate-400 mb-1">
                            <span>Progress</span><span>{p.pct}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="progress-fill h-full" style={{ width: `${p.pct}%` }} />
                          </div>
                        </div>
                        <span className="text-sm text-slate-500">👥 {p.followers} followers</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* All Projects */}
          <h2 className="font-bold text-lg mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>All Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.filter((p) => !p.featured).map((p) => (
              <Link key={p.name} href={p.href || "#"}>
                <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-[0_8px_32px_rgba(79,140,255,0.15)] hover:-translate-y-1 transition-all">
                  <div className={`h-32 flex items-center justify-center text-4xl bg-gradient-to-br ${p.gradient}`}>
                    {p.emoji}
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <Badge variant="gray" className="mb-1.5">{p.category}</Badge>
                        <h4 className="font-bold text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{p.name}</h4>
                        <div className="text-xs text-slate-400">by {p.creator}</div>
                      </div>
                    </div>
                    <p className="text-sm text-slate-500 mt-2 mb-4 leading-relaxed">{p.desc}</p>
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>{p.status}</span><span>{p.pct}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mb-3">
                      <div className="progress-fill h-full" style={{ width: `${p.pct}%` }} />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">👥 {p.followers} followers</span>
                      <button className="text-xs text-[#4F8CFF] font-semibold hover:underline">Follow →</button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
