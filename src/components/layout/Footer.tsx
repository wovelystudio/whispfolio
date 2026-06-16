import Link from "next/link";

const footerLinks = {
  Product: [
    { label: "Features", href: "/#features" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Explore", href: "/explore" },
    { label: "Changelog", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🫧</span>
              <span
                className="font-extrabold text-xl text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Wispfolio
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-[240px] leading-relaxed">
              Capture Inspiration. Grow Projects. Share Journeys.
            </p>
            <div className="flex gap-2 mt-4">
              {["𝕏", "in", "▶", "📸"].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="w-9 h-9 flex items-center justify-center bg-white/8 hover:bg-[#4F8CFF] rounded-xl text-sm transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([col, links]) => (
              <div key={col}>
                <h5
                  className="text-white text-sm font-bold mb-4"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {col}
                </h5>
                <ul className="space-y-2">
                  {links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-slate-400 text-sm hover:text-[#8EC5FF] transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-slate-500">
          <span>© 2025 Wispfolio. All rights reserved.</span>
          <span>Made with 💙 for creators everywhere</span>
        </div>
      </div>
    </footer>
  );
}
