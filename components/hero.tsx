import Image from "next/image";
import { FiArrowDown, FiArrowRight, FiGithub, FiLinkedin } from "react-icons/fi";
import { experience, profile } from "../lib/content";

const socials = [
  { href: profile.linkedin, label: "LinkedIn", Icon: FiLinkedin },
  { href: profile.github, label: "GitHub", Icon: FiGithub },
];

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 sm:pt-32 lg:pt-36">
      <div className="wrap">
        {/* Meta line */}
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <p className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-accent" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.role} <span className="text-ink/40">/</span>{" "}
            <span className="text-ink">{profile.company}</span>
          </p>
          <p className="hidden sm:block">
            {profile.location} <span className="text-ink/40">—</span> {profile.coords}
          </p>
        </div>

        <div className="grid gap-12 pb-14 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-20">
          {/* Headline + intro */}
          <div className="lg:col-span-7">
            <p className="reveal font-mono text-[12px] tracking-[0.06em] text-muted">
              Hello — I&apos;m <span className="text-ink">{profile.name}</span>.
            </p>

            <h1 className="mt-5 font-display text-[clamp(3.1rem,8.4vw,7.6rem)] font-[350] leading-[0.9] tracking-[-0.045em]">
              <span className="line">
                <span className="animate-rise">I build</span>
              </span>
              <span className="line">
                <span className="animate-rise [animation-delay:120ms]">
                  <em className="font-[300] italic text-accent">full-stack</em>
                </span>
              </span>
              <span className="line">
                <span className="animate-rise [animation-delay:240ms]">
                  AI products<span className="text-accent">.</span>
                </span>
              </span>
            </h1>

            <p
              className="reveal mt-10 max-w-[34rem] text-[17px] leading-[1.65] text-muted sm:text-[18px] lg:mt-14"
              data-delay="300"
            >
              {profile.intro}
            </p>

            <div className="reveal mt-9 flex flex-wrap items-center gap-x-5 gap-y-4" data-delay="380">
              <a
                href={profile.resume}
                download
                className="group inline-flex items-center gap-3 rounded-full bg-ink py-3 pl-6 pr-3 text-[15px] font-medium text-paper shadow-[0_14px_30px_-14px_rgb(var(--ink)/0.6)] transition-transform hover:-translate-y-0.5"
              >
                Download CV
                <span className="grid h-8 w-8 place-items-center rounded-full bg-paper/15 transition-transform group-hover:translate-y-0.5">
                  <FiArrowDown />
                </span>
              </a>
              <a
                href="#contact"
                className="glass group inline-flex items-center gap-2 rounded-full px-6 py-[15px] text-[15px] font-medium transition-transform hover:-translate-y-0.5"
              >
                Let&apos;s talk
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
              <ul className="flex items-center gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="glass grid h-12 w-12 place-items-center rounded-full text-[17px] text-muted transition-colors hover:text-accent"
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Portrait in a glass frame */}
          <figure
            className="reveal relative mx-auto w-full max-w-[360px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:mt-2 lg:max-w-[410px]"
            data-delay="200"
          >
            <div className="absolute inset-2 -z-10 sm:-inset-6 rounded-full bg-accent/30 blur-3xl" aria-hidden />
            <div className="glass group rounded-[32px] p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-soft">
                <Image
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 410px, 360px"
                  className="object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex items-baseline justify-between px-2 pb-1 pt-3.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                <span>Fig. 01 — {profile.name}</span>
                <span>{profile.city}, IN</span>
              </figcaption>
            </div>
          </figure>
        </div>

        {/* Bottom strip */}
        <div className="glass grid gap-6 rounded-[28px] px-6 py-6 sm:grid-cols-12 sm:items-center sm:px-8">
          <p className="flex items-baseline gap-3 sm:col-span-4">
            <span className="font-display text-5xl font-[350] leading-none tracking-tight">2+</span>
            <span className="text-[14px] leading-snug text-muted">
              years building
              <br />
              web &amp; AI products
            </span>
          </p>
          <div className="sm:col-span-8">
            <p className="eyebrow mb-2.5">Experience at</p>
            <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-2 font-display text-[22px] tracking-tight sm:text-[26px]">
              {experience.map((r, i) => (
                <li key={r.company} className={i === 0 ? "text-ink" : "text-ink/55"}>
                  {r.company}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
