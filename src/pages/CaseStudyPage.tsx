import { Link, useParams } from 'react-router-dom';
import { CASE_STUDIES } from '@/src/data/caseStudies';
import { ViewfinderFrame } from '@/src/components/ViewfinderFrame';
import { AberrationImage } from '@/src/components/AberrationImage';
import { Container } from '@/src/components/Container';

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = CASE_STUDIES.find((c) => c.slug === slug);

  if (!study) {
    return (
      <main className="relative z-10 flex min-h-screen flex-col justify-center">
        <Container>
          <Link
            to="/"
            className="hud-mono hud-invert -ml-1.5 mb-8 text-[var(--text-2)]"
          >
            ← Back
          </Link>
          <h1 className="font-sans text-[10vw] leading-[0.9] font-semibold tracking-[-0.03em] text-[var(--text)] uppercase md:text-[6vw]">
            NOT FOUND
          </h1>
          <p className="mt-4 max-w-[40ch] font-sans text-[16px] text-[var(--text-2)]">
            This case study could not be located. Return to the index to browse selected work.
          </p>
        </Container>
      </main>
    );
  }

  return (
    <main className="relative z-10 flex min-h-screen flex-col justify-center pt-32 pb-20">
      <Container>
        <Link
          to="/"
          className="hud-mono hud-invert -ml-1.5 mb-10 text-[var(--text-2)]"
        >
          ← Back
        </Link>

        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="hud-mono text-[var(--text-2)]">{study.category}</span>
          <span className="hud-mono text-[var(--text-3)]">·</span>
          <span className="hud-mono text-[var(--text-2)]">{study.year}</span>
        </div>

        <h1 className="font-sans text-[16vw] leading-[0.9] font-semibold tracking-[-0.03em] text-[var(--text)] uppercase md:text-[9vw]">
          {study.title}
        </h1>

        <p className="mt-6 max-w-[46ch] font-sans text-[18px] leading-[1.45] text-[var(--text)] md:text-[20px]">
          {study.summary}
        </p>

        <div className="mt-14 max-w-[820px]">
          <ViewfinderFrame
            active
            topLeftLabel={study.roles[0]}
            bottomRightLabel={study.roles[1]}
            className="aspect-[16/10] w-full"
          >
            <AberrationImage
              src={study.image}
              alt={study.alt}
              title={study.title}
              isActive
            />
          </ViewfinderFrame>
        </div>

        <p className="hud-mono mt-16 text-[var(--text-3)]">
          Full case study template coming in a future step.
        </p>
      </Container>
    </main>
  );
}
