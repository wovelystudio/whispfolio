"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Badge, ProgressBar, Tabs, Card, Avatar } from "@/components/ui";

const tabs = [
  { id: "journey", label: "🗺 Journey" },
  { id: "milestones", label: "✅ Milestones" },
  { id: "updates", label: "📝 Updates" },
  { id: "assets", label: "🗂 Assets" },
  { id: "team", label: "👥 Team" },
  { id: "about", label: "ℹ About" },
];

const timeline = [
  {
    title: "Project Started",
    date: "Jan 15, 2024",
    desc: "The adventure begins! First concept and world idea sketched out on a coffee break.",
    status: "completed",
    images: ["🎨 concept-sketch.png", "📄 idea-doc.pdf"],
  },
  {
    title: "World Concept Created",
    date: "Jan 28, 2024",
    desc: "First exploration of the floating islands world. Defined visual tone and gameplay pillars.",
    status: "completed",
    images: ["🗺 world-map-v1.png", "🌿 environment-concepts.png", "💜 mood-board.png"],
  },
  {
    title: "Character Design Finished",
    date: "Mar 5, 2024",
    desc: "Main character Kael finalized with 4 outfit variants and full animation rig.",
    status: "completed",
    images: ["✏️ kael-final.png"],
  },
  {
    title: "Prototype Built",
    date: "May 10, 2024",
    desc: "First playable build with basic movement, island traversal, and one puzzle mechanic.",
    status: "completed",
    images: [],
  },
  {
    title: "Beta Testing Started",
    date: "Aug 1, 2024 — Present",
    desc: "Closed beta with 50 testers providing feedback on combat feel, puzzle difficulty, and performance.",
    status: "active",
    images: [],
  },
  {
    title: "Launch 🚀",
    date: "Dec 2024",
    desc: "Full release on Steam and itch.io with launch week events and a creator AMA.",
    status: "upcoming",
    images: [],
  },
];

const dotColor: Record<string, string> = {
  completed: "bg-[#4F8CFF] shadow-[0_0_0_2px_#8EC5FF]",
  active: "bg-[#10B981] shadow-[0_0_0_3px_rgba(16,185,129,0.3)]",
  upcoming: "bg-slate-200 shadow-[0_0_0_2px_#CBD5E1]",
};

function JourneyTab() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        Project Journey
      </h3>
      <div className="relative pl-8">
        <div className="absolute left-[9px] top-2 bottom-0 w-0.5 bg-gradient-to-b from-[#4F8CFF] via-[#DBEAFE] to-transparent" />
        {timeline.map((t) => (
          <div key={t.title} className="relative mb-10">
            <div className={`absolute -left-[27px] top-1 w-4 h-4 rounded-full border-2 border-white ${dotColor[t.status]}`} />
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <strong className="text-sm font-bold">{t.title}</strong>
              <span className="text-xs text-slate-400">{t.date}</span>
              {t.status === "active" && <Badge variant="blue">Active</Badge>}
              {t.status === "upcoming" && <Badge variant="gray">Upcoming</Badge>}
            </div>
            <p className="text-sm text-slate-600">{t.desc}</p>
            {t.images.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {t.images.map((img) => (
                  <div key={img} className="bg-slate-100 text-slate-500 text-xs px-3 py-1.5 rounded-lg">
                    {img}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const milestoneGroups = [
  {
    label: "✅ Completed (21 of 34)",
    items: ["World Design & Map Layout", "Main Character — Kael", "Core Movement System", "Island 1 Full Environment", "Puzzle Mechanic Prototype", "Music Theme Composed"],
    status: "done",
  },
  {
    label: "🔵 In Progress",
    items: [{ name: "Combat System", pct: 60 }, { name: "Dialogue System", pct: 35 }],
    status: "active",
  },
  {
    label: "⏳ Upcoming",
    items: ["Beta Launch", "Steam Page Live", "Trailer Video", "Full Release"],
    status: "upcoming",
  },
];

function MilestonesTab() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Milestones</h3>
      <div className="space-y-3">
        {milestoneGroups.map((g) => (
          <div key={g.label}>
            <div className="text-xs font-bold uppercase tracking-widest text-slate-400 py-2">{g.label}</div>
            {g.items.map((item) => {
              const name = typeof item === "string" ? item : item.name;
              const pct = typeof item === "object" ? item.pct : null;
              return (
                <div
                  key={name}
                  className={`flex items-start gap-3 p-3 rounded-xl border text-sm mb-2 ${
                    g.status === "done"
                      ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]"
                      : g.status === "active"
                      ? "bg-[#EFF6FF] border-[#DBEAFE]"
                      : "bg-slate-50 border-slate-200 text-slate-400"
                  }`}
                >
                  <span className={g.status === "done" ? "text-[#4F8CFF]" : g.status === "active" ? "text-[#4F8CFF]" : "text-slate-400"}>
                    {g.status === "done" ? "✓" : g.status === "active" ? "◉" : "○"}
                  </span>
                  <div className="flex-1">
                    <div>{name}</div>
                    {pct !== null && (
                      <>
                        <ProgressBar value={pct} className="mt-1.5 h-1.5" />
                        <div className="text-xs text-slate-400 mt-1">{pct}% complete</div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

const updates = [
  {
    title: "New Combat System Prototype",
    date: "May 10, 2024",
    desc: "Added a fluid sword combat system with dodge rolls and parry timing. Feels much more responsive than v1!",
    emojis: ["⚔️", "🛡️"],
  },
  {
    title: "Island 2 Environment — First Pass",
    date: "Apr 22, 2024",
    desc: "Blocked out the second floating island — a jungle biome with ancient ruins and waterfalls.",
    emojis: ["🌿"],
  },
  {
    title: "Character Design: Kael — Final",
    date: "Mar 5, 2024",
    desc: "After 3 rounds of iteration, Kael's design is locked in. 4 outfit variants, all rigged and ready for animation.",
    emojis: [],
  },
];

function UpdatesTab() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recent Updates</h3>
      <div className="space-y-4">
        {updates.map((u) => (
          <Card key={u.title}>
            <div className="flex items-center justify-between mb-3">
              <strong className="text-sm font-bold">{u.title}</strong>
              <span className="text-xs text-slate-400">{u.date}</span>
            </div>
            {u.emojis.length > 0 && (
              <div className="flex gap-2 mb-3">
                {u.emojis.map((e) => (
                  <div key={e} className="w-20 h-14 bg-slate-100 rounded-xl flex items-center justify-center text-2xl">{e}</div>
                ))}
              </div>
            )}
            <p className="text-sm text-slate-500">{u.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

const assets = ["Characters", "Environments", "UI & Icons", "Audio", "Marketing", "Documents"];

function AssetsTab() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Assets</h3>
      <div className="grid grid-cols-3 gap-3">
        {assets.map((a) => (
          <div key={a} className="border border-slate-200 rounded-2xl p-5 text-center hover:border-[#4F8CFF] hover:bg-[#EFF6FF] cursor-pointer transition-all">
            <div className="text-3xl mb-2">📁</div>
            <div className="text-sm font-semibold text-slate-700">{a}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const team = [
  { name: "CloudForge Studio", role: "Creator & Game Designer", gradient: "from-[#4F8CFF] to-[#8EC5FF]", badge: "Lead" },
  { name: "Aria Moon", role: "Character & UI Designer", gradient: "from-[#F472B6] to-[#FBBF24]", badge: "Designer" },
  { name: "Dev Sharma", role: "Lead Developer", gradient: "from-[#34D399] to-[#4F8CFF]", badge: "Developer" },
];

function TeamTab() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Team</h3>
      <div className="grid grid-cols-3 gap-4">
        {team.map((t) => (
          <Card key={t.name} className="text-center">
            <Avatar name={t.name} gradient={t.gradient} size="lg" />
            <div className="mt-3 font-semibold text-sm">{t.name}</div>
            <div className="text-xs text-slate-500 mt-1">{t.role}</div>
            <Badge variant="blue" className="mt-2">{t.badge}</Badge>
          </Card>
        ))}
      </div>
    </div>
  );
}

function AboutTab() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>About Skybound Isles</h3>
      <Card className="mb-4">
        <h4 className="font-bold mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Project Story</h4>
        <p className="text-sm text-slate-600 leading-relaxed">
          Skybound Isles started as a doodle in a sketchbook — a world of floating islands where light and darkness battle for balance. After years of dreaming, CloudForge Studio finally took the leap and started building. This is a passion project born from a love of classic adventure games.
        </p>
      </Card>
      <Card className="mb-4">
        <h4 className="font-bold mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Tools Used</h4>
        <div className="flex flex-wrap gap-2">
          {["Unity", "C#", "Blender", "Photoshop", "Aseprite", "FMOD"].map((t) => (
            <Badge key={t} variant="gray">{t}</Badge>
          ))}
        </div>
      </Card>
      <Card>
        <h4 className="font-bold mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Links</h4>
        <div className="space-y-2">
          <a href="#" className="block text-sm text-[#4F8CFF]">🔗 Steam Page (Coming Soon)</a>
          <a href="#" className="block text-sm text-[#4F8CFF]">🐦 Follow on X/Twitter</a>
          <a href="#" className="block text-sm text-[#4F8CFF]">🎮 itch.io Page</a>
        </div>
      </Card>
    </div>
  );
}

const tabContent: Record<string, React.ReactNode> = {
  journey: <JourneyTab />,
  milestones: <MilestonesTab />,
  updates: <UpdatesTab />,
  assets: <AssetsTab />,
  team: <TeamTab />,
  about: <AboutTab />,
};

export default function ProjectPage() {
  const [activeTab, setActiveTab] = useState("journey");

  return (
    <>
      <Navbar />
      <main>
        {/* Banner */}
        <div className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1E3A6E 0%, #2563EB 40%, #4F8CFF 100%)" }}>
          <div className="absolute inset-0 opacity-5 pointer-events-none"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='2' fill='white'/%3E%3C/svg%3E\")" }} />

          <div className="max-w-6xl mx-auto px-6 pt-12 pb-0 relative">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="flex-1">
                <Badge variant="blue" className="mb-3 !bg-white/20 !text-white backdrop-blur-sm">🎮 Game Development</Badge>
                <h1 className="text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Skybound Isles</h1>
                <p className="text-white/80 text-lg max-w-xl">
                  An open-world fantasy adventure game set among floating islands. Explore, solve ancient puzzles, and restore the light.
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-4">
                  <Badge variant="white">🔵 In Development</Badge>
                  <span className="text-white/80 text-sm">Started <strong>Jan 15, 2024</strong></span>
                  <span className="text-white/80 text-sm">Launch Goal <strong>Dec 2024</strong></span>
                </div>
                <div className="max-w-sm mt-5">
                  <div className="flex justify-between text-xs text-white/70 mb-1.5">
                    <span>Overall Progress</span>
                    <span className="text-white font-bold">68%</span>
                  </div>
                  <div className="h-2.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white/90 rounded-full" style={{ width: "68%" }} />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2 flex-shrink-0">
                <button className="px-5 py-2.5 rounded-full text-sm font-semibold bg-white text-[#4F8CFF] hover:-translate-y-0.5 transition-all shadow-lg">
                  ⭐ Follow Project
                </button>
                <button className="px-5 py-2.5 rounded-full text-sm font-semibold border border-white/40 text-white hover:bg-white/10 transition-all">
                  ↗ Share
                </button>
              </div>
            </div>

            {/* Stats bar */}
            <div className="mt-8 bg-white/10 backdrop-blur-sm border-t border-white/15 rounded-none">
              <div className="flex flex-wrap justify-center divide-x divide-white/20 py-4">
                {[["1,247", "Followers"], ["34", "Milestones"], ["156", "Updates"], ["482", "Assets Uploaded"]].map(([val, lbl]) => (
                  <div key={lbl} className="text-center px-10 py-1">
                    <div className="text-white font-extrabold text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{val}</div>
                    <div className="text-white/60 text-xs mt-0.5">{lbl}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="mb-8 overflow-x-auto">
            <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-start">
            <div className="animate-fade-in">
              {tabContent[activeTab]}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <Card>
                <h4 className="font-bold mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>About this Project</h4>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">An open-world fantasy adventure game set among floating islands. Play as a young explorer on a quest to restore the lost light.</p>
                <div className="border-t border-slate-100 pt-4 flex flex-wrap gap-2">
                  {["Unity", "C#", "Blender", "Photoshop"].map((t) => (
                    <Badge key={t} variant="gray">{t}</Badge>
                  ))}
                </div>
              </Card>

              <Card>
                <h4 className="font-bold mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recent Updates</h4>
                <div className="space-y-3">
                  {[{ title: "New Character Design", date: "May 10" }, { title: "Island 2 Environment", date: "Apr 22" }].map((u) => (
                    <div key={u.title} className="flex gap-2 items-center">
                      <Avatar name="C" size="sm" />
                      <div>
                        <div className="text-sm font-semibold">{u.title}</div>
                        <div className="text-xs text-slate-400">{u.date}, 2024</div>
                      </div>
                    </div>
                  ))}
                </div>
                <a href="#" className="block text-sm text-[#4F8CFF] mt-3">View all updates →</a>
              </Card>

              <Card>
                <h4 className="font-bold mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Top Supporters</h4>
                <div className="space-y-2">
                  {[
                    { name: "Aria Moon", count: 156, g: "from-[#F472B6] to-[#FBBF24]" },
                    { name: "Dev S.", count: 89, g: "from-[#34D399] to-[#4F8CFF]" },
                    { name: "Noah Smith", count: 72, g: "from-[#FBBF24] to-[#EF4444]" },
                  ].map((s) => (
                    <div key={s.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar name={s.name} gradient={s.g} size="sm" />
                        <span className="text-sm">{s.name}</span>
                      </div>
                      <Badge variant="blue">{s.count} ❤️</Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
