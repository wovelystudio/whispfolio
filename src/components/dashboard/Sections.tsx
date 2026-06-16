import { Card, Badge, ProgressBar, Avatar, Input } from "@/components/ui";
import Link from "next/link";

/* ─── Stat Card ─── */
function StatCard({ icon, value, label, change, up }: { icon: string; value: string; label: string; change: string; up?: boolean }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="text-2xl mb-3">{icon}</div>
      <div className="text-2xl font-extrabold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{value}</div>
      <div className="text-sm text-slate-500 mt-0.5">{label}</div>
      <div className={`text-xs font-semibold mt-2 ${up ? "text-emerald-600" : "text-slate-400"}`}>{change}</div>
    </div>
  );
}

/* ─── Project Card Row ─── */
function ProjectRow({ name, category, pct, status, followers, gradient, emoji, href }:
  { name: string; category: string; pct: number; status: string; followers: string; gradient: string; emoji: string; href?: string }) {
  const statusVariant: Record<string, "blue"|"green"|"yellow"> = { "In Dev": "blue", "Live": "green", "Planning": "yellow" };
  const content = (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 flex gap-4 items-center hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 bg-gradient-to-br ${gradient}`}>{emoji}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <div>
            <div className="font-semibold text-sm">{name}</div>
            <div className="text-xs text-slate-400">{category}</div>
          </div>
          <Badge variant={statusVariant[status] || "gray"}>{status}</Badge>
        </div>
        <ProgressBar value={pct} className="h-1.5 mt-2" />
        <div className="flex justify-between mt-1">
          <span className="text-xs text-slate-400">{pct}%</span>
          <span className="text-xs text-slate-400">👥 {followers} followers</span>
        </div>
      </div>
    </div>
  );
  return href ? <Link href={href}>{content}</Link> : content;
}

const projects = [
  { name: "Skybound Isles", category: "Game Development", pct: 68, status: "In Dev", followers: "1,247", gradient: "from-[#1E3A6E] to-[#4F8CFF]", emoji: "🎮", href: "/project" },
  { name: "Portfolio Website", category: "Web Design", pct: 92, status: "Live", followers: "342", gradient: "from-[#6D28D9] to-[#8B5CF6]", emoji: "🌐" },
  { name: "Mobile App Redesign", category: "UI/UX Design", pct: 22, status: "Planning", followers: "89", gradient: "from-[#0F766E] to-[#34D399]", emoji: "📱" },
];

/* ─── OVERVIEW ─── */
export function OverviewSection() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6 bg-[#EFF6FF] border border-[#DBEAFE] rounded-2xl px-5 py-4">
        <div>
          <h3 className="font-bold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Welcome back, Sachi! 🫧</h3>
          <p className="text-slate-500 text-sm">Here&apos;s what&apos;s happening with your projects today.</p>
        </div>
        <span className="text-xs text-slate-400">Jun 14, 2025</span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon="📁" value="3" label="Active Projects" change="+1 this month" up />
        <StatCard icon="✅" value="47" label="Tasks Completed" change="+12 this week" up />
        <StatCard icon="👥" value="1,247" label="Total Followers" change="+38 this week" up />
        <StatCard icon="☁️" value="2.4 GB" label="Storage Used" change="of 10 GB free" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5">
        <div>
          <div className="flex justify-between items-center mb-3">
            <h4 className="font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Active Projects</h4>
            <button className="text-sm text-[#4F8CFF] font-medium">View all →</button>
          </div>
          <div className="space-y-3">
            {projects.map((p) => <ProjectRow key={p.name} {...p} />)}
          </div>
        </div>

        <div className="space-y-4">
          <Card>
            <h4 className="font-bold mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recent Activity</h4>
            <div className="space-y-3">
              {[
                { dot: "bg-[#4F8CFF]", title: "Update published", sub: "Skybound Isles · 2h ago" },
                { dot: "bg-emerald-500", title: "Milestone completed", sub: "Character Design · 1d ago" },
                { dot: "bg-amber-400", title: "Asset uploaded", sub: "player_concept_v2.png · 2d ago" },
                { dot: "bg-[#8EC5FF]", title: "New follower", sub: "Aria Moon followed you · 3d ago" },
              ].map((a) => (
                <div key={a.title} className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${a.dot}`} />
                  <div>
                    <div className="text-sm font-semibold">{a.title}</div>
                    <div className="text-xs text-slate-400">{a.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h4 className="font-bold mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Storage</h4>
            <div className="text-xs text-slate-500 mb-1.5">Google Drive — 2.4 GB of 10 GB</div>
            <ProgressBar value={24} className="h-2.5" />
            <div className="flex justify-between mt-2">
              <span className="text-xs text-slate-400">2.4 GB used</span>
              <span className="text-xs text-slate-400">7.6 GB free</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ─── PROJECTS ─── */
export function ProjectsSection() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>My Projects</h3>
        <button className="px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] shadow-[0_4px_14px_rgba(79,140,255,0.3)]">
          + New Project
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div key={p.name} className={`rounded-3xl border overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all ${p.href ? "cursor-pointer" : ""}`}>
            <Link href={p.href || "#"}>
              <div className={`h-28 flex items-center justify-center text-4xl bg-gradient-to-br ${p.gradient}`}>{p.emoji}</div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-bold">{p.name}</div>
                    <div className="text-xs text-slate-400">{p.category}</div>
                  </div>
                  <Badge variant={p.status === "Live" ? "green" : p.status === "Planning" ? "yellow" : "blue"}>{p.status}</Badge>
                </div>
                <ProgressBar value={p.pct} className="mt-3" />
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-slate-400">{p.pct}%</span>
                  <span className="text-xs text-slate-400">👥 {p.followers}</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
        {/* New Project card */}
        <div className="rounded-3xl border-2 border-dashed border-slate-200 h-48 flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-[#4F8CFF] hover:text-[#4F8CFF] cursor-pointer transition-all">
          <div className="text-3xl">＋</div>
          <div className="text-sm font-semibold">New Project</div>
        </div>
      </div>
    </div>
  );
}

/* ─── INSPIRATION HUB ─── */
const inspirations = [
  { title: "RPG UI Kit — Clean Fantasy", source: "Dribbble", note: "Inspired the health bar design for Skybound Isles", tags: ["Pinned", "Game UI"], bg: "bg-gradient-to-br from-[#DBEAFE] to-[#EFF6FF]", emoji: "🎮" },
  { title: "Floating Island Concept Art", source: "Behance", note: "Color palette reference for island environments", tags: ["Art Style"], bg: "bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A]", emoji: "✨" },
  { title: "Hollow Knight — Game Feel", source: "Web Clip", note: "Combat juiciness and particle effects reference", tags: ["Game Feel"], bg: "bg-gradient-to-br from-[#ECFDF5] to-[#A7F3D0]", emoji: "🌿" },
  { title: "Ambient OST Collection", source: "Kickstarter", note: "Music mood reference for exploration areas", tags: [], bg: "bg-gradient-to-br from-[#FDF4FF] to-[#FAE8FF]", emoji: "🎵" },
];

export function InspirationSection() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Inspiration Hub</h3>
        <button className="px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] shadow-[0_4px_14px_rgba(79,140,255,0.3)]">+ Save Inspiration</button>
      </div>
      <Input icon="🔍" placeholder="Search your saved inspiration..." className="mb-4" />
      <div className="flex flex-wrap gap-2 mb-6">
        {["All", "🎨 Dribbble", "🖌 Behance", "🚀 Product Hunt", "💡 Kickstarter", "🌐 Web Clips"].map((f, i) => (
          <button key={f} className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all ${i === 0 ? "text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF]" : "text-[#4F8CFF] bg-[#EFF6FF] border border-[#DBEAFE] hover:bg-[#DBEAFE]"}`}>{f}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {inspirations.map((ins) => (
          <Card key={ins.title} hover>
            <div className={`h-24 rounded-xl flex items-center justify-center text-3xl mb-4 ${ins.bg}`}>{ins.emoji}</div>
            <div className="font-semibold text-sm">{ins.title}</div>
            <div className="text-xs text-slate-400 mb-2">from {ins.source}</div>
            <div className="text-xs text-slate-500 mb-3">{ins.note}</div>
            <div className="flex flex-wrap gap-1.5">
              {ins.tags.map((t) => <Badge key={t} variant="blue" className="text-[10px]">{t}</Badge>)}
            </div>
          </Card>
        ))}
        <div className="rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-[#4F8CFF] hover:text-[#4F8CFF] cursor-pointer transition-all min-h-[180px]">
          <div className="text-2xl">＋</div>
          <div className="text-sm">Save Inspiration</div>
        </div>
      </div>
    </div>
  );
}

/* ─── PROOF WALL ─── */
const proofItems = [
  { type: "Update", title: "New Combat System Prototype", date: "May 10, 2024", desc: "Added fluid sword combat with dodge rolls and parry timing. The hit detection is finally right after 3 attempts.", likes: 42, comments: 8 },
  { type: "Milestone", title: "Character Design: Kael — FINAL ✅", date: "Apr 22, 2024", desc: "After 3 rounds of iteration, Kael's design is locked in. 4 outfit variants, all rigged and ready for animation.", likes: 87, comments: 14 },
];

export function ProofWallSection() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Proof Wall</h3>
        <button className="px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] shadow-[0_4px_14px_rgba(79,140,255,0.3)]">+ Create Update</button>
      </div>
      <div className="space-y-4">
        {proofItems.map((p) => (
          <Card key={p.title}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <Avatar name="S" size="sm" />
                <div>
                  <div className="text-sm font-semibold">Skybound Isles</div>
                  <div className="text-xs text-slate-400">{p.date}</div>
                </div>
              </div>
              <Badge variant={p.type === "Milestone" ? "green" : "blue"}>{p.type}</Badge>
            </div>
            <h4 className="font-bold mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{p.title}</h4>
            <p className="text-sm text-slate-500">{p.desc}</p>
            <div className="flex gap-3 mt-4">
              <button className="text-sm text-slate-500 hover:text-rose-500 transition-colors">❤️ {p.likes}</button>
              <button className="text-sm text-slate-500 hover:text-[#4F8CFF] transition-colors">💬 {p.comments}</button>
              <button className="text-sm text-slate-500 hover:text-[#4F8CFF] transition-colors">🔗 Share</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ─── ASSETS ─── */
export function AssetsSection() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Asset Library</h3>
        <button className="px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] shadow-[0_4px_14px_rgba(79,140,255,0.3)]">⬆ Upload</button>
      </div>
      <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded-2xl p-4 flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📁</span>
          <div>
            <div className="font-semibold text-sm">Google Drive Connected</div>
            <div className="text-xs text-slate-500">2.4 GB used · Last synced 2 hours ago</div>
          </div>
        </div>
        <button className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#4F8CFF] bg-white border border-[#DBEAFE] hover:bg-[#DBEAFE] transition-all">Sync Now</button>
      </div>
      <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-4 flex items-center gap-3 mb-6 opacity-50">
        <span className="text-2xl">📁</span>
        <div><div className="font-semibold text-sm">OneDrive</div><div className="text-xs text-slate-400">Coming soon</div></div>
      </div>
      <h4 className="font-bold mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Folders</h4>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[["Assets", "248"], ["Marketing", "34"], ["Documents", "21"], ["Archive", "67"]].map(([name, count]) => (
          <div key={name} className="border border-slate-200 rounded-2xl p-4 text-center hover:border-[#4F8CFF] hover:bg-[#EFF6FF] cursor-pointer transition-all">
            <div className="text-2xl mb-2">📁</div>
            <div className="text-sm font-semibold">{name}</div>
            <div className="text-xs text-slate-400">{count} files</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── CHECKLIST ─── */
const tasks = [
  { label: "World Design & Map Layout", done: true, due: "Jan 28" },
  { label: "Main Character — Kael", done: true, due: "Mar 5" },
  { label: "Core Movement System", done: true, due: "Apr 1" },
  { label: "Combat System", done: false, active: true, due: "Aug 15" },
  { label: "Dialogue System", done: false, active: true, due: "Sep 1" },
  { label: "Beta Launch", done: false, active: false, due: "Oct 2024" },
  { label: "Steam Page Live", done: false, active: false, due: "Nov 2024" },
];

export function ChecklistSection() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-xl" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Checklist</h3>
        <button className="px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] shadow-[0_4px_14px_rgba(79,140,255,0.3)]">+ Add Task</button>
      </div>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Skybound Isles</h4>
          <span className="text-sm text-slate-500">34 / 50 tasks</span>
        </div>
        <ProgressBar value={68} className="mb-5" />
        <div className="space-y-2">
          {tasks.map((t) => (
            <div
              key={t.label}
              className={`flex items-center gap-3 p-3 rounded-xl border text-sm ${
                t.done ? "bg-[#ECFDF5] border-[#A7F3D0]" : t.active ? "bg-[#EFF6FF] border-[#DBEAFE]" : "bg-slate-50 border-slate-200"
              }`}
            >
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                t.done ? "bg-[#4F8CFF] border-[#4F8CFF]" : t.active ? "border-[#4F8CFF]" : "border-slate-300"
              }`}>
                {t.done && <span className="text-white text-[10px]">✓</span>}
              </div>
              <span className={t.done ? "line-through text-slate-400" : t.active ? "text-slate-700" : "text-slate-400"}>{t.label}</span>
              <div className="ml-auto flex-shrink-0">
                {t.active && !t.done && <Badge variant="yellow" className="text-[10px]">Due {t.due}</Badge>}
                {(t.done || (!t.active && !t.done)) && <span className="text-xs text-slate-400">{t.due}</span>}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ─── FOLLOWERS ─── */
const followers = [
  { name: "Aria Moon", role: "UI Designer", time: "2 min ago", gradient: "from-[#F472B6] to-[#FBBF24]", top: true },
  { name: "Dev Sharma", role: "Indie Developer", time: "15 min ago", gradient: "from-[#34D399] to-[#4F8CFF]", top: false },
  { name: "Lin Chen", role: "Game Artist", time: "1h ago", gradient: "from-[#6D28D9] to-[#8B5CF6]", top: false },
  { name: "Fatima Zahra", role: "Student", time: "3h ago", gradient: "from-[#EF4444] to-[#F97316]", top: false },
];

export function FollowersSection() {
  return (
    <div>
      <h3 className="font-bold text-xl mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Followers</h3>
      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard icon="👥" value="1,247" label="Total Followers" change="+38 this week" up />
        <StatCard icon="❤️" value="4,821" label="Total Likes Received" change="+156 this week" up />
        <StatCard icon="💬" value="312" label="Comments" change="+22 this week" up />
      </div>
      <h4 className="font-bold mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recent Followers</h4>
      <div className="space-y-3">
        {followers.map((f) => (
          <div key={f.name} className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-2xl">
            <Avatar name={f.name} gradient={f.gradient} size="md" />
            <div className="flex-1">
              <div className="text-sm font-semibold">{f.name}</div>
              <div className="text-xs text-slate-400">{f.role} · {f.time}</div>
            </div>
            {f.top && <Badge variant="blue">Top Supporter</Badge>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── SETTINGS ─── */
export function SettingsSection() {
  return (
    <div>
      <h3 className="font-bold text-xl mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Settings</h3>
      <div className="max-w-lg space-y-5">
        <Card>
          <h4 className="font-bold mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Profile</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Display Name</label>
              <Input defaultValue="Sachi" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Username</label>
              <Input defaultValue="@sachi" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Bio</label>
              <textarea
                className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#4F8CFF] resize-none"
                rows={3}
                defaultValue="Creator & indie game developer building Skybound Isles 🎮"
              />
            </div>
            <button className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] shadow-[0_4px_14px_rgba(79,140,255,0.3)]">
              Save Changes
            </button>
          </div>
        </Card>

        <Card>
          <h4 className="font-bold mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Current Plan</h4>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">Creator Plan</div>
              <div className="text-xs text-slate-500 mt-0.5">$5/month · Renews Jul 14, 2025</div>
            </div>
            <button className="px-4 py-2 rounded-full text-sm font-semibold text-[#4F8CFF] bg-[#EFF6FF] border border-[#DBEAFE] hover:bg-[#DBEAFE] transition-all">
              Upgrade to Studio
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
