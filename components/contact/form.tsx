"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FiArrowRight, FiCheck } from "react-icons/fi";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "peer w-full border-0 border-b border-invert-fg/30 bg-transparent px-0 pb-3 pt-6 text-[17px] text-invert-fg placeholder-transparent outline-none transition-colors focus:border-invert-accent";
const label =
  "pointer-events-none absolute left-0 top-6 origin-left font-mono text-[11px] uppercase tracking-[0.14em] text-invert-muted transition-all duration-200 peer-focus:-translate-y-5 peer-focus:text-invert-accent peer-[:not(:placeholder-shown)]:-translate-y-5";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formRef.current || status === "sending") return;
    setStatus("sending");
    try {
      await emailjs.sendForm(
        "service_4xgpdcp",
        "template_95399lb",
        formRef.current,
        "GEwHwVXmIbUCXxZEx"
      );
      setStatus("sent");
      formRef.current.reset();
    } catch (err) {
      console.error("Error sending message:", err);
      setStatus("error");
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        <div className="relative">
          <input id="f-name" name="name" type="text" required placeholder="Name" autoComplete="name" className={field} />
          <label htmlFor="f-name" className={label}>Name</label>
        </div>
        <div className="relative">
          <input id="f-email" name="email" type="email" required placeholder="Email" autoComplete="email" className={field} />
          <label htmlFor="f-email" className={label}>Email</label>
        </div>
      </div>
      <div className="relative">
        <textarea id="f-message" name="message" required rows={4} placeholder="Message" className={`${field} resize-none`} />
        <label htmlFor="f-message" className={label}>Message</label>
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-3 rounded-full bg-invert-accent py-3 pl-6 pr-3 text-[15px] font-medium text-invert transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
          <span className="grid h-8 w-8 place-items-center rounded-full bg-invert/90 text-invert-accent">
            <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </button>

        <p role="status" aria-live="polite" className="text-[14px]">
          {status === "sent" && (
            <span className="inline-flex items-center gap-2 text-invert-accent">
              <FiCheck /> Sent — I&apos;ll get back to you soon.
            </span>
          )}
          {status === "error" && (
            <span className="text-invert-muted">
              Couldn&apos;t send that. Please email me directly instead.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
