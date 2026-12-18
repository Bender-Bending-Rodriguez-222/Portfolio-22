import { HeroSection } from '@/src/components/HeroSection';
import { CompaniesSection } from '@/src/components/CompaniesSection';
import { SelectedWorkSection } from '@/src/components/SelectedWorkSection';
import { ProcessSection } from '@/src/components/ProcessSection';

export function HomePage() {
  return (
    <main className="relative z-10 w-full">
      <HeroSection />

      <CompaniesSection />

      <SelectedWorkSection />

      <ProcessSection />

      {/* Tall placeholder block for the next section */}
      <section
        id="about"
        className="relative flex min-h-screen w-full flex-col items-center justify-center border-t border-[var(--border)] bg-[var(--bg)] px-5 md:px-8"
      >
        <div id="testimonials" className="sr-only" aria-hidden="true" />
        <div id="projects" className="sr-only" aria-hidden="true" />
        <span className="hud-mono text-[var(--text-3)]">NEXT: ABOUT</span>
      </section>
    </main>
  );
}
