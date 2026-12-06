import { FiGithub, FiLinkedin } from "react-icons/fi";
import { nav, profile } from "../lib/content";

export default function Footer() {
  return (
    <footer className="bg-invert text-invert-fg">
      <div className="wrap">
       <div className="border-t border-invert-fg/15 py-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-[350] italic leading-none tracking-[-0.03em]">
              {profile.name}
              <span className="text-invert-accent">.</span>
            </p>
            <p className="mt-3 text-[14px] text-invert-muted">{profile.role}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14.5px] text-invert-muted">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="u-link pb-0.5 transition-colors hover:text-invert-fg">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-invert-fg/10 pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-invert-muted">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <ul className="flex items-center gap-4 text-base">
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-invert-accent"><FiLinkedin /></a></li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors hover:text-invert-accent"><FiGithub /></a></li>
          </ul>
          <a href="#top" className="u-link pb-0.5 transition-colors hover:text-invert-fg">Back to top ↑</a>
        </div>
       </div>
      </div>
    </footer>
  );
}
