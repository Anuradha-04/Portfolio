import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../lib/content";
import SectionHead, { Dot, Em } from "./section-head";

export default function Projects() {
  return (
    <section id="projects" className="wrap pt-28 sm:pt-36 lg:pt-44">
      <SectionHead
        index="03"
        label="Projects"
        title={
          <>
            Things I&apos;ve <Em>built</Em>
            <Dot />
          </>
        }
        intro="Selected platforms from my work at SAT n Paper and The Entrepreneurship Network."
      />

      <ol className="grid gap-4 sm:gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <li
            key={p.name}
            className={`reveal ${i === 0 ? "md:col-span-2" : ""}`}
            data-delay={(i % 2) * 90}
          >
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-hover group flex h-full flex-col rounded-[28px] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    <span className="text-accent">0{i + 1}</span>
                    <span className="mx-2 text-ink/25">/</span>
                    {p.company}
                  </p>
                  <h3
                    className={`mt-4 font-display font-[380] leading-[1.02] tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent ${
                      i === 0 ? "text-[clamp(2.2rem,4.6vw,3.8rem)]" : "text-[clamp(1.8rem,3vw,2.5rem)]"
                    }`}
                  >
                    {p.name}
                  </h3>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink/15 bg-paper/40 text-xl transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                  <FiArrowUpRight />
                </span>
              </div>

              <p className={`mt-5 text-[16px] leading-[1.65] text-ink/80 ${i === 0 ? "max-w-2xl" : ""}`}>
                {p.body}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6 text-muted">
                {p.stack.map((s) => (
                  <li key={s} className="tag">
                    {s}
                  </li>
                ))}
              </ul>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
