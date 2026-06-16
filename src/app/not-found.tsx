import Link from "next/link";
import Navbar from "@/components/layout/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">
        <div className="text-7xl mb-6 animate-wisp-float inline-block">🫧</div>
        <h1
          className="text-6xl font-extrabold gradient-text mb-4"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          404
        </h1>
        <h2
          className="text-2xl font-bold text-slate-800 mb-3"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          This wisp floated away…
        </h2>
        <p className="text-slate-500 text-lg max-w-sm mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex gap-3">
          <Link
            href="/"
            className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] shadow-[0_4px_14px_rgba(79,140,255,0.35)] hover:-translate-y-0.5 transition-all"
          >
            🏠 Back to Home
          </Link>
          <Link
            href="/explore"
            className="px-6 py-3 rounded-full text-sm font-semibold text-[#4F8CFF] bg-[#EFF6FF] border border-[#DBEAFE] hover:bg-[#DBEAFE] transition-all"
          >
            Explore Projects
          </Link>
        </div>
      </main>
    </>
  );
}
