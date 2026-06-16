"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/explore", label: "Explore Projects" },
    { href: "/#features", label: "Features" },
    { href: "/#how", label: "How it Works" },
    { href: "/#pricing", label: "Pricing" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/88 backdrop-blur-xl border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl drop-shadow-[0_2px_6px_rgba(79,140,255,0.4)]">🫧</span>
          <span
            className="font-[family-name:var(--font-display)] font-extrabold text-xl gradient-text"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Wispfolio
          </span>
        </Link>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={clsx(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all",
                  pathname === l.href
                    ? "text-[#4F8CFF] bg-[#EFF6FF]"
                    : "text-slate-600 hover:text-[#4F8CFF] hover:bg-[#EFF6FF]"
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-full text-sm font-medium text-slate-600 hover:text-[#4F8CFF] hover:bg-[#EFF6FF] transition-all"
          >
            Log In
          </Link>
          <Link
            href="/dashboard"
            className="px-5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] shadow-[0_4px_14px_rgba(79,140,255,0.35)] hover:shadow-[0_8px_24px_rgba(79,140,255,0.45)] hover:-translate-y-0.5 transition-all"
          >
            Sign Up Free
          </Link>
        </div>
      </div>
    </nav>
  );
}
