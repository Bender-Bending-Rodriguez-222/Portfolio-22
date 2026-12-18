import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '@/src/data/siteConfig';
import { Container } from '@/src/components/Container';

export function ContactPage() {
  return (
    <main className="relative z-10 flex min-h-screen flex-col justify-center pt-32 pb-20">
      <Container>
        <Link
          to="/"
          className="hud-mono hud-invert -ml-1.5 mb-10 text-[var(--text-2)]"
        >
          ← Back
        </Link>

        <span
          className="mb-3 block text-[16px] leading-none text-[var(--text-2)]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          say hello —
        </span>

        <h1 className="font-sans text-[16vw] leading-[0.9] font-semibold tracking-[-0.03em] text-[var(--text)] uppercase md:text-[9vw]">
          CONTACT
        </h1>

        <p className="mt-6 max-w-[42ch] font-sans text-[18px] leading-[1.45] text-[var(--text-2)]">
          Available for full-time product design roles. Reach out directly while the contact form is being built.
        </p>

        <div className="mt-8">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="hud-mono email-cta-link text-[14px]"
          >
            {SITE_CONFIG.email} ↗
          </a>
        </div>
      </Container>
    </main>
  );
}
