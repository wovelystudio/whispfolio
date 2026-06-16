"use client";
import { clsx } from "clsx";

export type DashboardSection =
  | "overview" | "projects" | "inspiration" | "proofwall"
  | "assets" | "checklist" | "followers" | "settings";

const navItems: { id: DashboardSection; icon: string; label: string; badge?: string }[] = [
  { id: "overview", icon: "🏠", label: "Dashboard" },
  { id: "projects", icon: "📁", label: "Projects", badge: "3" },
  { id: "inspiration", icon: "💡", label: "Inspiration Hub" },
  { id: "proofwall", icon: "📸", label: "Proof Wall" },
  { id: "assets", icon: "🗂️", label: "Assets" },
  { id: "checklist", icon: "✅", label: "Checklist" },
  { id: "followers", icon: "👥", label: "Followers" },
];

interface SidebarProps {
  active: DashboardSection;
  onChange: (s: DashboardSection) => void;
}

export default function DashboardSidebar({ active, onChange }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-white border-r border-slate-200 flex flex-col z-40">
      {/* Logo */}
      <div className="flex items-center gap-2 px-5 py-5 border-b border-slate-100">
        <span className="text-2xl">🫧</span>
        <span className="font-extrabold text-lg gradient-text" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Wispfolio
        </span>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-2 pb-2">Main</div>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={clsx(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
              active === item.id
                ? "bg-[#EFF6FF] text-[#4F8CFF] font-semibold"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
            )}
          >
            <span className="w-5 text-center">{item.icon}</span>
            <span className="flex-1 text-left">{item.label}</span>
            {item.badge && (
              <span className="bg-[#EFF6FF] text-[#4F8CFF] text-xs font-bold px-1.5 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </button>
        ))}

        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-2 pt-4 pb-2">Account</div>
        <button
          onClick={() => onChange("settings")}
          className={clsx(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
            active === "settings"
              ? "bg-[#EFF6FF] text-[#4F8CFF] font-semibold"
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
          )}
        >
          <span className="w-5 text-center">⚙️</span>
          <span>Settings</span>
        </button>
      </div>

      {/* New Project button */}
      <div className="p-4 border-t border-slate-100">
        <button className="w-full py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] shadow-[0_4px_14px_rgba(79,140,255,0.3)] hover:shadow-[0_8px_20px_rgba(79,140,255,0.4)] transition-all">
          + New Project
        </button>
      </div>
    </aside>
  );
}
