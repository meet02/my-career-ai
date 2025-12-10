import Link from "next/link";
import { cursorPayload } from "@/data/site";
import { Container } from "./container";

export function ContactCard() {
  const contactPage = cursorPayload.pages.find((p) => p.type === "contact");
  const contact = cursorPayload.contact;
  if (!contactPage) return null;

  return (
    <section className="py-16">
      <Container className="grid gap-8 md:grid-cols-[1fr_0.9fr] md:items-start">
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold md:text-4xl">{contactPage.title}</h2>
            <p className="text-lg text-slate-300 leading-relaxed">{contactPage.content_markdown}</p>
          </div>
          <div className="card space-y-4 rounded-2xl p-6">
            <div className="text-sm font-semibold uppercase tracking-wide text-primary">
              Get in touch
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-slate-200">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
                  <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <a href={`mailto:${contact.email}`} className="hover:text-primary transition-colors">
                  {contact.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-slate-200">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
                  <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <a href={`tel:${contact.phone}`} className="hover:text-primary transition-colors">
                  {contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 text-slate-200">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
                  <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span>{contact.location}</span>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              {contact.social.map((item) => (
                <Link
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-primary transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/20"
                >
                  <span className="text-sm font-semibold">{item.platform[0]}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="card rounded-2xl p-6">
          <div className="mb-6 text-sm font-semibold uppercase tracking-wide text-primary">
            Send a message
          </div>
          <form className="space-y-5">
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-400">Name</label>
              <input
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition-all duration-200 focus:border-primary/60 focus:bg-white/10 focus:ring-2 focus:ring-primary/20"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-400">Email</label>
              <input
                type="email"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition-all duration-200 focus:border-primary/60 focus:bg-white/10 focus:ring-2 focus:ring-primary/20"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium text-slate-400">Message</label>
              <textarea
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition-all duration-200 focus:border-primary/60 focus:bg-white/10 focus:ring-2 focus:ring-primary/20"
                rows={5}
                placeholder="How can I help?"
                required
              />
            </div>
            <button
              type="button"
              className="group w-full rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-3 text-sm font-semibold text-slate-950 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/30"
              title="Wire to /api/contact to enable submissions"
            >
              Send message
            </button>
          </form>
          <p className="mt-4 text-xs text-slate-500">
            Configure the form action at <code className="text-primary">{contactPage.form_action}</code> once the backend endpoint is available.
          </p>
        </div>
      </Container>
    </section>
  );
}

