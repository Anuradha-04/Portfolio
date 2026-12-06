import { experience } from "../lib/content";
import SectionHead, { Dot, Em } from "./section-head";

export default function Experience() {
  return (
    <section id="experience" className="wrap pt-28 sm:pt-36 lg:pt-44">
      <SectionHead
        index="02"
        label="Experience"
        title={
          <>
            Where I&apos;ve <Em>worked</Em>
            <Dot />
          </>
        }
        intro="Full-stack engineering and AI-powered products, from MERN apps to RAG pipelines."
      />

      <ol className="space-y-5">
        {experience.map((r, i) => (
          <li
            key={r.company}
            className="reveal glass glass-hover grid gap-x-12 gap-y-6 rounded-[28px] p-6 sm:p-9 lg:grid-cols-12"
          >
            {/* Dates */}
            <div className="lg:col-span-3">
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] tabular-nums text-ink">
                {r.start} — {r.end}
              </p>
              {r.current && (
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-on-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-on-accent" />
                  Current
                </p>
              )}
              <p className="mt-6 hidden font-display text-[64px] font-[300] leading-none text-ink/10 lg:block">
                0{i + 1}
              </p>
            </div>

            {/* Role */}
            <div className="lg:col-span-9">
              <h3 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-[380] leading-[1.02] tracking-[-0.03em]">
                {r.company}
              </h3>
              <p className="mt-2 text-[16px] italic text-muted">{r.title}</p>

              <ul className="mt-6 max-w-3xl space-y-3">
                {r.points.map((p) => (
                  <li key={p} className="relative pl-5 text-[16px] leading-[1.65] text-ink/85">
                    <span className="absolute left-0 top-[0.75em] h-px w-3 bg-accent" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2">
                {r.tags.map((t) => (
                  <li key={t} className="tag text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
