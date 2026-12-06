import type { ReactNode } from "react";

type Props = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: string;
  invert?: boolean;
};

export default function SectionHead({ index, label, title, intro, invert }: Props) {
  return (
    <header className="grid gap-6 pb-12 sm:pb-16 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-3">
        <p
          className={`reveal flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] ${
            invert ? "text-invert-muted" : "text-muted"
          }`}
        >
          <span className={invert ? "text-invert-accent" : "text-accent"}>§ {index}</span>
          <span className="h-px w-8 bg-current opacity-40" />
          <span>{label}</span>
        </p>
      </div>
      <div className="lg:col-span-9">
        <h2
          className="reveal font-display text-[clamp(2.6rem,6.4vw,5.4rem)] font-[380] leading-[0.95] tracking-[-0.035em]"
          data-delay="80"
        >
          {title}
        </h2>
        {intro && (
          <p
            className={`reveal mt-6 max-w-xl text-[17px] leading-relaxed ${
              invert ? "text-invert-muted" : "text-muted"
            }`}
            data-delay="160"
          >
            {intro}
          </p>
        )}
      </div>
    </header>
  );
}

/** Italic accent word + full stop, used in every section title. */
export function Em({ children, invert }: { children: ReactNode; invert?: boolean }) {
  return <em className={`italic ${invert ? "text-invert-accent" : "text-accent"}`}>{children}</em>;
}

export function Dot({ invert }: { invert?: boolean }) {
  return <span className={invert ? "text-invert-accent" : "text-accent"}>.</span>;
}
