import { FiArrowUpRight } from "react-icons/fi";
import { profile } from "../../lib/content";
import SectionHead, { Dot, Em } from "../section-head";
import ContactForm from "./form";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Call", value: profile.phone, href: profile.phoneHref },
  { label: "WhatsApp", value: "Send a message", href: profile.whatsapp },
  { label: "LinkedIn", value: "Anuradha Singh", href: profile.linkedin },
  { label: "GitHub", value: "Anuradha-04", href: profile.github },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative mt-28 overflow-hidden bg-invert text-invert-fg sm:mt-36 lg:mt-44"
    >
      {/* Local glow so the dark glass has colour to frost */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-invert-accent/25 blur-[110px]" />
        <span className="absolute -right-32 top-1/3 h-[460px] w-[460px] rounded-full bg-[#c24f7a]/20 blur-[110px]" />
      </div>

      <div className="wrap relative pb-24 pt-20 sm:pt-28">
        <SectionHead
          invert
          index="05"
          label="Contact"
          title={
            <>
              Let&apos;s <Em invert>talk</Em>
              <Dot invert />
            </>
          }
          intro="Have a project or an opportunity in mind? Send me a message and I'll get back to you."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          <ul className="glass-dark reveal rounded-[28px] px-6 py-2 sm:px-8 lg:col-span-5">
            {channels.map((c) => (
              <li key={c.label} className="border-t border-white/10 first:border-t-0">
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-invert-muted">
                      {c.label}
                    </span>
                    <span className="mt-1 block break-words text-[18px] transition-colors group-hover:text-invert-accent sm:text-[20px]">
                      {c.value}
                    </span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-lg text-invert-muted transition-all group-hover:rotate-45 group-hover:border-invert-accent group-hover:text-invert-accent">
                    <FiArrowUpRight />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="glass-dark reveal rounded-[28px] p-6 sm:p-10 lg:col-span-7" data-delay="120">
            <p className="font-display text-[28px] font-[400] tracking-tight">Send a message</p>
            <p className="mt-1 text-[14.5px] text-invert-muted">I usually reply within a day.</p>
            <div className="mt-4">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
