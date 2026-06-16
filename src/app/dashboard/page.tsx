"use client";
import { useState } from "react";
import DashboardSidebar, { type DashboardSection } from "@/components/dashboard/Sidebar";
import { Input } from "@/components/ui";
import {
  OverviewSection, ProjectsSection, InspirationSection,
  ProofWallSection, AssetsSection, ChecklistSection,
  FollowersSection, SettingsSection,
} from "@/components/dashboard/Sections";

const sectionTitles: Record<DashboardSection, string> = {
  overview: "Dashboard",
  projects: "My Projects",
  inspiration: "Inspiration Hub",
  proofwall: "Proof Wall",
  assets: "Assets",
  checklist: "Checklist",
  followers: "Followers",
  settings: "Settings",
};

const sectionComponents: Record<DashboardSection, React.ReactNode> = {
  overview: <OverviewSection />,
  projects: <ProjectsSection />,
  inspiration: <InspirationSection />,
  proofwall: <ProofWallSection />,
  assets: <AssetsSection />,
  checklist: <ChecklistSection />,
  followers: <FollowersSection />,
  settings: <SettingsSection />,
};

export default function DashboardPage() {
  const [section, setSection] = useState<DashboardSection>("overview");

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <DashboardSidebar active={section} onChange={setSection} />

      <div className="flex-1 ml-60 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-8 py-3 flex items-center justify-between">
          <h2
            className="font-extrabold text-xl text-slate-900"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {sectionTitles[section]}
          </h2>
          <div className="flex items-center gap-3">
            <Input icon="🔍" placeholder="Search..." className="w-48 !py-2 !text-xs" />
            <button className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-lg hover:bg-slate-200 transition-colors">
              🔔
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4F8CFF] to-[#8EC5FF] flex items-center justify-center text-white font-bold text-sm">
              S
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-8">
          <div key={section} className="animate-fade-in">
            {sectionComponents[section]}
          </div>
        </main>
      </div>
    </div>
  );
}
