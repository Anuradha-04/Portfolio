import { about } from "../lib/content";
import SectionHead, { Dot, Em } from "./section-head";

export default function About() {
  return (
    <section id="about" className="wrap pt-24 sm:pt-32 lg:pt-40">
      <SectionHead
        index="01"
        label="About"
        title={
          <>
            Clean code, <Em>user-centric</Em> products
            <Dot />
          </>
        }
        intro={about.lede}
      />

      {/* Metrics */}
      <dl className="grid grid-cols-3 gap-3 sm:gap-5">
        {about.metrics.map((m, i) => (
          <div
            key={m.label}
            className="reveal glass glass-hover flex flex-col-reverse justify-end rounded-[24px] px-4 py-6 sm:rounded-[28px] sm:px-8 sm:py-10"
            data-delay={i * 90}
          >
            <dt className="mt-3 text-[12.5px] leading-snug text-muted sm:text-[15px]">{m.label}</dt>
            <dd className="font-display text-[clamp(2.3rem,7vw,5.6rem)] font-[340] leading-none tracking-[-0.04em]">
              {m.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Focus areas */}
      <div className="mt-16 grid gap-x-12 gap-y-8 sm:mt-24 lg:grid-cols-12">
        <p className="eyebrow reveal lg:col-span-3 lg:pt-8">What I work on</p>
        <ol className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-9">
          {about.focus.map((f, i) => (
            <li
              key={f.title}
              className="reveal glass glass-hover rounded-[24px] p-6 sm:p-7"
              data-delay={(i % 2) * 100}
            >
              <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
              <h3 className="mt-4 font-display text-[26px] font-[400] leading-tight tracking-tight">{f.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{f.body}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Education */}
      <div className="reveal glass mt-5 grid gap-3 rounded-[24px] px-6 py-5 sm:px-7 lg:grid-cols-12 lg:gap-12">
        <p className="eyebrow self-center lg:col-span-3">Education</p>
        <p className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 lg:col-span-9">
          <span className="text-[17px]">
            <span className="font-display text-[22px] italic">{about.education.degree}</span>
            <span className="text-muted">, {about.education.school}</span>
          </span>
          <span className="font-mono text-[12px] tabular-nums text-muted">{about.education.years}</span>
        </p>
      </div>
    </section>
  );
}
