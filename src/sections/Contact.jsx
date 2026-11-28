import React, { useState } from "react";
import { profile } from "../data";
import { copyText, spotlightHandlers } from "../hooks";
import { Reveal, SectionHeading, SocialLinks, WindowDots } from "../components/ui";

const MAX_MESSAGE = 1000;

function ContactRow({ icon, label, value, href, copy }) {
  return (
    <div className="card card-glow spotlight flex items-center gap-4 p-4" {...spotlightHandlers()}>
      <span className="relative flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary">
        <i className={icon} />
      </span>
      <div className="relative min-w-0 flex-1">
        <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500">{label}</p>
        {href ? (
          <a href={href} className="block truncate font-medium text-white transition hover:text-primary">
            {value}
          </a>
        ) : (
          <p className="truncate font-medium text-white">{value}</p>
        )}
      </div>
      {copy && (
        <button
          type="button"
          onClick={() => copyText(value, label)}
          className="relative flex h-9 w-9 flex-none items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-primary/40 hover:text-primary"
          aria-label={`Copy ${label.toLowerCase()}`}
          title={`Copy ${label.toLowerCase()}`}
        >
          <i className="far fa-copy" />
        </button>
      )}
    </div>
  );
}

function Field({ id, label, type = "text", placeholder, autoComplete }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-xs text-slate-400">
        <span className="text-primary">const</span> {label} =
      </label>
      <input id={id} name={id} type={type} required autoComplete={autoComplete} className="field" placeholder={placeholder} />
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [messageLength, setMessageLength] = useState(0);

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus("missing-config");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: form.subject.value,
          from_name: form.name.value,
          email: form.email.value,
          message: form.message.value,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Message delivery failed");
      form.reset();
      setMessageLength(0);
      setStatus("sent");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30rem] bg-gradient-to-t from-secondary/10 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="05"
          eyebrow="get-in-touch"
          title="Let's build something"
          accent="together."
          subtitle="I'm open to full-time opportunities and freelance projects where I can apply my skills, keep learning and add real value. My inbox is always open."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="min-w-0 space-y-4">
            <ContactRow icon="fas fa-envelope" label="Email" value={profile.email} href={`mailto:${profile.email}`} copy />
            <ContactRow icon="fas fa-phone" label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, "")}`} copy />
            <ContactRow icon="fas fa-location-dot" label="Location" value={profile.location} />
            <div className="card p-5">
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-500">find me online</p>
              <SocialLinks />
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-accent/20 bg-accent/5 px-4 py-3 text-sm text-slate-300">
              <i className="fas fa-bolt text-accent" />
              Usually replies within 24 hours.
            </div>
          </Reveal>

          <Reveal delay={100} className="card min-w-0 overflow-hidden">
            <div className="flex items-center gap-3 border-b border-white/10 bg-ink-950/60 px-5 py-3">
              <WindowDots />
              <span className="font-mono text-xs text-slate-500">new-message.ts</span>
            </div>
            <form onSubmit={submit} className="space-y-5 p-5 sm:p-8">
              <div className="grid gap-5 md:grid-cols-2">
                <Field id="name" label="name" placeholder="Your name" autoComplete="name" />
                <Field id="email" label="email" type="email" placeholder="you@company.com" autoComplete="email" />
              </div>
              <Field id="subject" label="subject" placeholder="Project inquiry / Job opportunity" />
              <div>
                <label htmlFor="message" className="mb-2 flex justify-between font-mono text-xs text-slate-400">
                  <span>
                    <span className="text-primary">const</span> message =
                  </span>
                  <span className={messageLength > MAX_MESSAGE * 0.9 ? "text-amber-300" : "text-slate-500"}>
                    {messageLength}/{MAX_MESSAGE}
                  </span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  maxLength={MAX_MESSAGE}
                  onChange={(e) => setMessageLength(e.target.value.length)}
                  className="field resize-none"
                  placeholder="Tell me about your project or role…"
                />
              </div>

              {status === "sent" && (
                <p className="fade-up flex items-center gap-2 rounded-lg bg-accent/10 px-4 py-3 text-sm text-accent" role="status">
                  <i className="fas fa-circle-check" /> Message sent successfully. I will get back to you soon.
                </p>
              )}
              {status === "missing-config" && (
                <p className="fade-up rounded-lg bg-amber-400/10 px-4 py-3 text-sm text-amber-300" role="alert">
                  Contact form is not configured yet. Add the Web3Forms access key to the environment.
                </p>
              )}
              {status === "error" && (
                <p className="fade-up rounded-lg bg-red-400/10 px-4 py-3 text-sm text-red-300" role="alert">
                  Message could not be sent. Please try again or email me directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                <i className={`fas ${status === "sending" ? "fa-spinner fa-spin" : "fa-paper-plane"}`} />
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
