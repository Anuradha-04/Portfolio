import { skills } from "../lib/content";
import SectionHead, { Dot, Em } from "./section-head";

// Bento spans: wide / narrow, then narrow / wide.
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function Skills() {
  return (
    <section id="skills" className="wrap pt-28 sm:pt-36 lg:pt-44">
      <SectionHead
        index="04"
        label="Skills"
        title={
          <>
            My <Em>toolkit</Em>
            <Dot />
          </>
        }
      />

      <div className="grid gap-4 sm:gap-5 lg:grid-cols-12">
        {skills.map((s, i) => (
          <article
            key={s.group}
            className={`reveal glass glass-hover rounded-[28px] p-6 sm:p-8 ${spans[i] ?? "lg:col-span-6"}`}
            data-delay={(i % 2) * 90}
          >
            <header className="flex items-start justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-[clamp(1.7rem,3vw,2.3rem)] font-[400] leading-none tracking-tight">
                    {s.group}
                  </h3>
                  <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">{s.note}</p>
                </div>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-muted">
                {String(s.items.length).padStart(2, "0")}
              </span>
            </header>

            <ul className="mt-7 flex flex-wrap gap-2">
              {s.items.map((item) => {
                const hot = s.featured?.includes(item);
                return (
                  <li key={item} className={`chip ${hot ? "chip-hot" : ""}`}>
                    {hot && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />}
                    {item}
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
