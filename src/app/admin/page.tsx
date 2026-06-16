"use client";
import { useState } from "react";
import { clsx } from "clsx";
import { Badge, Card, ProgressBar, Avatar } from "@/components/ui";

type AdminSection = "overview" | "users" | "projects" | "reports" | "billing" | "analytics";

const navItems: { id: AdminSection; icon: string; label: string }[] = [
  { id: "overview", icon: "🏠", label: "Dashboard" },
  { id: "users", icon: "👥", label: "Users" },
  { id: "projects", icon: "📁", label: "Projects" },
  { id: "reports", icon: "🚩", label: "Reports" },
  { id: "billing", icon: "💳", label: "Billing" },
  { id: "analytics", icon: "📊", label: "Analytics" },
];

const titles: Record<AdminSection, string> = {
  overview: "Dashboard",
  users: "User Management",
  projects: "Project Management",
  reports: "Reports & Moderation",
  billing: "Billing & Revenue",
  analytics: "Analytics",
};

/* ─── Mini Sparkline ─── */
function Sparkline({ color = "#4F8CFF" }: { color?: string }) {
  const pts = [20, 35, 28, 45, 38, 52, 60, 55, 70, 65, 80, 75];
  const max = Math.max(...pts);
  const w = 80, h = 32;
  const points = pts.map((v, i) => `${(i / (pts.length - 1)) * w},${h - (v / max) * h}`).join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── BAR CHART ─── */
function BarChart() {
  const data = [
    { day: "Mon", v: 48 }, { day: "Tue", v: 62 }, { day: "Wed", v: 55 },
    { day: "Thu", v: 78 }, { day: "Fri", v: 90 }, { day: "Sat", v: 44 }, { day: "Sun", v: 38 },
  ];
  const max = Math.max(...data.map((d) => d.v));
  return (
    <div className="flex items-end gap-2 h-32">
      {data.map((d) => (
        <div key={d.day} className="flex flex-col items-center gap-1 flex-1">
          <div
            className="w-full rounded-t-lg bg-gradient-to-t from-[#4F8CFF] to-[#8EC5FF] transition-all"
            style={{ height: `${(d.v / max) * 100}%` }}
          />
          <div className="text-[10px] text-slate-400">{d.day}</div>
        </div>
      ))}
    </div>
  );
}

/* ─── DONUT CHART ─── */
function DonutChart() {
  const slices = [
    { label: "Game Dev", pct: 38, color: "#4F8CFF" },
    { label: "Design", pct: 21, color: "#8EC5FF" },
    { label: "Web Dev", pct: 17, color: "#34D399" },
    { label: "Mobile Apps", pct: 11, color: "#FBBF24" },
    { label: "Other", pct: 13, color: "#E2E8F0" },
  ];
  let cumulative = 0;
  const r = 40, cx = 50, cy = 50;
  const circ = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-6">
      <svg width="100" height="100" viewBox="0 0 100 100">
        {slices.map((s) => {
          const offset = circ * (1 - cumulative / 100);
          const dash = circ * (s.pct / 100);
          cumulative += s.pct;
          return (
            <circle
              key={s.label}
              cx={cx} cy={cy} r={r}
              fill="none"
              stroke={s.color}
              strokeWidth="18"
              strokeDasharray={`${dash} ${circ - dash}`}
              strokeDashoffset={offset}
              transform={`rotate(-90 ${cx} ${cy})`}
            />
          );
        })}
      </svg>
      <div className="space-y-1.5">
        {slices.map((s) => (
          <div key={s.label} className="flex items-center gap-2 text-xs">
            <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
            <span className="text-slate-600">{s.label}</span>
            <span className="text-slate-400 ml-auto">{s.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── OVERVIEW ─── */
function OverviewContent() {
  const cards = [
    { icon: "👤", label: "Total Users", value: "12,543", change: "+12.5%", up: true },
    { icon: "📁", label: "Total Projects", value: "25,318", change: "+15.3%", up: true },
    { icon: "📝", label: "Total Updates", value: "156,782", change: "+18.7%", up: true },
    { icon: "⚡", label: "Active Users", value: "5,832", change: "+9.4%", up: true },
  ];
  const signups = [
    { name: "Aria Moon", time: "2m ago", gradient: "from-[#F472B6] to-[#FBBF24]" },
    { name: "Devansh Verma", time: "15m ago", gradient: "from-[#4F8CFF] to-[#8EC5FF]" },
    { name: "Lin Chen", time: "32m ago", gradient: "from-[#34D399] to-[#4F8CFF]" },
    { name: "Fatima Zahra", time: "1h ago", gradient: "from-[#EF4444] to-[#F97316]" },
    { name: "Noah Smith", time: "2h ago", gradient: "from-[#6D28D9] to-[#8B5CF6]" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6 bg-[#EFF6FF] border border-[#DBEAFE] rounded-2xl px-5 py-4">
        <div>
          <h3 className="font-bold text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Welcome back, Sachi! 👋</h3>
          <p className="text-slate-500 text-sm">Here&apos;s what&apos;s happening on Wispfolio.</p>
        </div>
        <span className="text-xs text-slate-400">May 13 – May 18, 2024</span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map((c) => (
          <div key={c.label} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-xs text-slate-500 mb-1">{c.label}</div>
                <div className="text-2xl font-extrabold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{c.value}</div>
                <div className={`text-xs font-semibold mt-1 ${c.up ? "text-emerald-600" : "text-red-500"}`}>{c.change}</div>
              </div>
              <Sparkline />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_300px] gap-5">
        <Card>
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Projects Created — This Week</h4>
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-3xl font-extrabold text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>1,234</span>
            <span className="text-emerald-600 text-sm font-semibold mb-1">+16.2%</span>
          </div>
          <BarChart />
        </Card>

        <Card>
          <h4 className="font-bold mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Top Categories</h4>
          <DonutChart />
        </Card>

        <Card>
          <h4 className="font-bold mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Recent Signups</h4>
          <div className="space-y-3">
            {signups.map((s) => (
              <div key={s.name} className="flex items-center gap-2">
                <Avatar name={s.name} gradient={s.gradient} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">{s.name}</div>
                  <div className="text-xs text-slate-400">{s.time}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
        {[
          { label: "Storage Used", value: "2.45 TB", sub: "of 10 TB", pct: 24, icon: "☁️" },
          { label: "Monthly Revenue", value: "$4,820", sub: "+16.4%", up: true, icon: "💰" },
          { label: "Active Subscriptions", value: "1,234", sub: "+11.2%", up: true, icon: "📦" },
          { label: "Support Tickets", value: "23", sub: "-8.3%", up: false, icon: "🎫" },
        ].map((c) => (
          <div key={c.label} className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="text-lg mb-2">{c.icon}</div>
            <div className="text-xs text-slate-500">{c.label}</div>
            <div className="text-xl font-extrabold mt-0.5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{c.value}</div>
            {c.pct !== undefined ? (
              <ProgressBar value={c.pct} className="mt-2 h-1.5" />
            ) : (
              <div className={`text-xs font-semibold mt-1 ${c.up ? "text-emerald-600" : "text-red-500"}`}>{c.sub}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── USERS ─── */
function UsersContent() {
  const users = [
    { name: "Aria Moon", email: "aria@example.com", plan: "Creator", status: "Active", joined: "Jan 2024", gradient: "from-[#F472B6] to-[#FBBF24]" },
    { name: "CloudForge Studio", email: "cf@example.com", plan: "Studio", status: "Active", joined: "Jan 2024", gradient: "from-[#4F8CFF] to-[#8EC5FF]" },
    { name: "Dev Sharma", email: "dev@example.com", plan: "Creator", status: "Active", joined: "Feb 2024", gradient: "from-[#34D399] to-[#4F8CFF]" },
    { name: "Lin Chen", email: "lin@example.com", plan: "Free", status: "Active", joined: "Mar 2024", gradient: "from-[#6D28D9] to-[#8B5CF6]" },
    { name: "Noah Smith", email: "noah@example.com", plan: "Pro", status: "Suspended", joined: "Dec 2023", gradient: "from-[#FBBF24] to-[#EF4444]" },
  ];
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-3">
          <input placeholder="Search users..." className="border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#4F8CFF] w-56" />
          <select className="border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none">
            <option>All Plans</option><option>Free</option><option>Creator</option><option>Studio</option><option>Pro</option>
          </select>
        </div>
        <button className="px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] shadow-[0_4px_14px_rgba(79,140,255,0.3)]">+ Invite User</button>
      </div>
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-slate-100 bg-slate-50">
            <tr>
              {["User", "Email", "Plan", "Status", "Joined", "Actions"].map((h) => (
                <th key={h} className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider px-5 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((u) => (
              <tr key={u.name} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={u.name} gradient={u.gradient} size="sm" />
                    <span className="text-sm font-semibold">{u.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-sm text-slate-500">{u.email}</td>
                <td className="px-5 py-3"><Badge variant={u.plan === "Pro" ? "blue" : u.plan === "Studio" ? "green" : u.plan === "Creator" ? "yellow" : "gray"}>{u.plan}</Badge></td>
                <td className="px-5 py-3"><Badge variant={u.status === "Active" ? "green" : "gray"}>{u.status}</Badge></td>
                <td className="px-5 py-3 text-sm text-slate-500">{u.joined}</td>
                <td className="px-5 py-3">
                  <div className="flex gap-2">
                    <button className="text-xs text-[#4F8CFF] hover:underline">View</button>
                    <button className="text-xs text-amber-500 hover:underline">Suspend</button>
                    <button className="text-xs text-red-500 hover:underline">Ban</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─── PROJECTS ADMIN ─── */
function ProjectsContent() {
  const projects = [
    { name: "Skybound Isles", creator: "CloudForge Studio", category: "Game Dev", status: "Active", followers: "1,247", featured: true, flagged: false },
    { name: "Portfolio Website", creator: "Aria Moon", category: "Design", status: "Active", followers: "342", featured: false, flagged: false },
    { name: "Mobile App Redesign", creator: "Dev Sharma", category: "UI/UX", status: "Active", followers: "89", featured: false, flagged: false },
    { name: "Suspicious Project", creator: "Unknown", category: "Other", status: "Flagged", followers: "12", featured: false, flagged: true },
  ];
  return (
    <div>
      <div className="flex justify-between mb-6">
        <input placeholder="Search projects..." className="border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#4F8CFF] w-64" />
        <div className="flex gap-2">
          <button className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#4F8CFF] bg-[#EFF6FF] border border-[#DBEAFE]">All</button>
          <button className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-500 bg-slate-100">Featured</button>
          <button className="px-3 py-1.5 rounded-full text-xs font-semibold text-red-500 bg-red-50">Flagged</button>
        </div>
      </div>
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-slate-100 bg-slate-50">
            <tr>
              {["Project", "Creator", "Category", "Status", "Followers", "Actions"].map((h) => (
                <th key={h} className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider px-5 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {projects.map((p) => (
              <tr key={p.name} className="hover:bg-slate-50">
                <td className="px-5 py-3 text-sm font-semibold">{p.name}</td>
                <td className="px-5 py-3 text-sm text-slate-500">{p.creator}</td>
                <td className="px-5 py-3"><Badge variant="gray">{p.category}</Badge></td>
                <td className="px-5 py-3"><Badge variant={p.flagged ? "yellow" : "green"}>{p.status}</Badge></td>
                <td className="px-5 py-3 text-sm text-slate-500">{p.followers}</td>
                <td className="px-5 py-3">
                  <div className="flex gap-2">
                    <button className="text-xs text-[#4F8CFF] hover:underline">View</button>
                    {!p.featured && <button className="text-xs text-amber-500 hover:underline">Feature</button>}
                    <button className="text-xs text-red-500 hover:underline">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─── REPORTS ─── */
function ReportsContent() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        {[{ label: "Reported Users", value: "8", icon: "👤" }, { label: "Reported Projects", value: "3", icon: "📁" }, { label: "Pending Review", value: "11", icon: "⏳" }].map((c) => (
          <div key={c.label} className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="text-2xl mb-2">{c.icon}</div>
            <div className="text-2xl font-extrabold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{c.value}</div>
            <div className="text-sm text-slate-500">{c.label}</div>
          </div>
        ))}
      </div>
      <Card>
        <h4 className="font-bold mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Moderation Queue</h4>
        {[
          { type: "User", name: "BadActor123", reason: "Spam / fake project", time: "2h ago", severity: "high" },
          { type: "Project", name: "Crypto Scam Project", reason: "Misleading information", time: "5h ago", severity: "high" },
          { type: "User", name: "SpamUser99", reason: "Posting spam updates", time: "1d ago", severity: "medium" },
        ].map((r) => (
          <div key={r.name} className="flex items-center gap-4 py-3 border-b border-slate-100 last:border-0">
            <Badge variant={r.type === "User" ? "blue" : "yellow"}>{r.type}</Badge>
            <div className="flex-1">
              <div className="text-sm font-semibold">{r.name}</div>
              <div className="text-xs text-slate-400">{r.reason} · {r.time}</div>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 rounded-full text-xs font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors">Remove</button>
              <button className="px-3 py-1 rounded-full text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors">Dismiss</button>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

/* ─── BILLING ─── */
function BillingContent() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Monthly Revenue", value: "$4,820", change: "+16.4%", up: true },
          { label: "Active Subscriptions", value: "1,234", change: "+11.2%", up: true },
          { label: "Refund Requests", value: "7", change: "-2 this week", up: true },
          { label: "Avg Revenue/User", value: "$3.91", change: "+2.1%", up: true },
        ].map((c) => (
          <div key={c.label} className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="text-xs text-slate-500">{c.label}</div>
            <div className="text-2xl font-extrabold mt-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{c.value}</div>
            <div className={`text-xs font-semibold mt-1 ${c.up ? "text-emerald-600" : "text-red-500"}`}>{c.change}</div>
          </div>
        ))}
      </div>

      <Card>
        <h4 className="font-bold mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Plan Breakdown</h4>
        <div className="space-y-4">
          {[
            { name: "Free", users: "9,842", pct: 79, color: "bg-slate-200" },
            { name: "Creator ($5/mo)", users: "1,932", pct: 15, color: "bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF]" },
            { name: "Studio ($12/mo)", users: "543", pct: 4, color: "bg-gradient-to-r from-[#34D399] to-[#4F8CFF]" },
            { name: "Pro ($20/mo)", users: "226", pct: 2, color: "bg-gradient-to-r from-[#6D28D9] to-[#8B5CF6]" },
          ].map((p) => (
            <div key={p.name}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium">{p.name}</span>
                <span className="text-slate-400">{p.users} users ({p.pct}%)</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${p.color}`} style={{ width: `${p.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ─── ANALYTICS ─── */
function AnalyticsContent() {
  const metrics = [
    { label: "Daily Active Users", value: "3,421", change: "+8.2%", up: true },
    { label: "Monthly Growth", value: "+12.5%", change: "vs last month", up: true },
    { label: "Project Creation Rate", value: "84/day", change: "+5.1%", up: true },
    { label: "Retention Rate", value: "68%", change: "+3.2%", up: true },
  ];
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="text-xs text-slate-500">{m.label}</div>
            <div className="text-2xl font-extrabold mt-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{m.value}</div>
            <div className={`text-xs font-semibold mt-1 ${m.up ? "text-emerald-600" : "text-red-500"}`}>{m.change}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <h4 className="font-bold mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Daily Active Users — This Week</h4>
          <BarChart />
        </Card>
        <Card>
          <h4 className="font-bold mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Traffic Sources</h4>
          <div className="space-y-3">
            {[
              { source: "Organic Search", pct: 42 },
              { source: "Direct", pct: 28 },
              { source: "Social Media", pct: 18 },
              { source: "Referral", pct: 12 },
            ].map((s) => (
              <div key={s.source}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{s.source}</span>
                  <span className="text-slate-400">{s.pct}%</span>
                </div>
                <ProgressBar value={s.pct} className="h-1.5" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

const sectionMap: Record<AdminSection, React.ReactNode> = {
  overview: <OverviewContent />,
  users: <UsersContent />,
  projects: <ProjectsContent />,
  reports: <ReportsContent />,
  billing: <BillingContent />,
  analytics: <AnalyticsContent />,
};

export default function AdminPage() {
  const [section, setSection] = useState<AdminSection>("overview");

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-60 bg-white border-r border-slate-200 flex flex-col z-40">
        <div className="flex items-center gap-2 px-5 py-5 border-b border-slate-100">
          <span className="text-2xl">🫧</span>
          <div>
            <div className="font-extrabold text-base gradient-text" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Wispfolio</div>
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Admin</div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              className={clsx(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                section === item.id
                  ? "bg-[#EFF6FF] text-[#4F8CFF] font-semibold"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
              )}
            >
              <span className="w-5 text-center">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4F8CFF] to-[#8EC5FF] flex items-center justify-center text-white text-xs font-bold">S</div>
            <div>
              <div className="text-xs font-semibold">Sachi</div>
              <div className="text-[10px] text-slate-400">Owner</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 ml-60 flex flex-col overflow-hidden">
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
          <div>
            <h2 className="font-extrabold text-xl text-slate-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {titles[section]}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-xs text-slate-400">⚙️ Settings</div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4F8CFF] to-[#8EC5FF] flex items-center justify-center text-white font-bold text-sm">S</div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-8">
          <div key={section} className="animate-fade-in">
            {sectionMap[section]}
          </div>
        </main>
      </div>
    </div>
  );
}
