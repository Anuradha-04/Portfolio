"use client";

import { useEffect, useState } from "react";
import { FiMoon, FiSun, FiMenu, FiX } from "react-icons/fi";
import { nav, profile } from "../lib/content";

function useLocalTime(tz: string) {
  const [time, setTime] = useState<string>("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: tz,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [tz]);
  return time;
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const ids = nav.map((n) => n.id);

export default function Nav() {
  const time = useLocalTime(profile.timezone);
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <nav
          className={`mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-6 rounded-full pl-5 pr-2 transition-[background-color,box-shadow,border-color] duration-300 sm:pl-6 ${
            scrolled || open ? "glass" : "border border-transparent"
          }`}
          aria-label="Primary"
        >
          <a href="#top" className="group flex items-baseline gap-2" onClick={() => setOpen(false)}>
            <span className="font-display text-[22px] font-medium italic leading-none tracking-tight">
              as<span className="text-accent">.</span>
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:inline">
              {profile.name}
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n, i) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={`relative rounded-full px-3 py-1.5 text-[14px] transition-colors ${
                    active === n.id ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className="mr-1 font-mono text-[10px] text-accent/80">0{i + 1}</span>
                  {n.label}
                  {active === n.id && (
                    <span className="absolute inset-x-3 -bottom-px h-px bg-ink" aria-hidden />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-4">
            <span
              className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-muted lg:inline"
              title="Local time in Bengaluru"
            >
              BLR <span className="tabular-nums text-ink">{time || "--:--"}</span> IST
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-[15px] transition-colors hover:border-ink/40"
              aria-label="Toggle colour theme"
            >
              <FiMoon className="icon-moon" />
              <FiSun className="icon-sun" />
            </button>
            <a
              href="#contact"
              className="hidden rounded-full bg-ink px-4 py-2 text-[13.5px] font-medium text-paper transition-transform hover:-translate-y-px sm:inline-block"
            >
              Hire me
            </a>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-paper/80 pt-24 backdrop-blur-2xl transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="wrap flex flex-col">
          {nav.map((n, i) => (
            <li key={n.id} className="border-b border-ink/10">
              <a
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-5"
              >
                <span className="font-display text-4xl tracking-tight">{n.label}</span>
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="wrap mt-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          <span>{profile.location}</span>
          <span className="tabular-nums">{time} IST</span>
        </div>
      </div>
    </>
  );
}
