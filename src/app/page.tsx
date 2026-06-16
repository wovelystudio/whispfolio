import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import { StatsSection, FeaturesSection, HowItWorks, TestimonialsSection } from "@/components/home/Sections";
import PricingSection from "@/components/home/PricingSection";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <HowItWorks />
        <TestimonialsSection />
        <PricingSection />

        {/* CTA Banner */}
        <section className="py-24 bg-gradient-to-r from-[#4F8CFF] to-[#8EC5FF] relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Ccircle cx='30' cy='30' r='2' fill='%23ffffff' fill-opacity='0.08'/%3E%3C/g%3E%3C/svg%3E\")" }} />
          <div className="max-w-3xl mx-auto px-6 text-center relative">
            <div className="text-5xl mb-4 drop-shadow-[0_4px_16px_rgba(255,255,255,0.4)]">🫧</div>
            <h2 className="text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Ready to grow your project?
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Join 10,000+ creators already documenting their journeys on Wispfolio.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center px-8 py-4 rounded-full text-[#4F8CFF] bg-white font-bold text-base shadow-[0_4px_24px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 transition-all"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Start Your Wispfolio — It&apos;s Free
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
