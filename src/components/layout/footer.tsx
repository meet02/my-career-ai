import Link from "next/link";
import { cursorPayload } from "@/data/site";
import { Container } from "../container";

export function Footer() {
  const { contact, site } = cursorPayload;
  return (
    <footer className="relative mt-20 border-t border-white/5 bg-gradient-to-b from-[#050913]/90 to-[#050913] py-12 text-sm">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />
      <Container className="relative flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="space-y-3">
          <div className="text-lg font-bold text-white">{site.author.name}</div>
          <div className="text-slate-300">{site.author.role}</div>
          <div className="flex items-center gap-2 text-slate-400">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {contact.location}
          </div>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex flex-wrap items-center gap-4 text-slate-300">
            <Link
              href={`mailto:${contact.email}`}
              className="group flex items-center gap-2 transition-colors hover:text-primary"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {contact.email}
            </Link>
            <span className="hidden text-slate-600 md:inline">•</span>
            <Link
              href={`tel:${contact.phone}`}
              className="group flex items-center gap-2 transition-colors hover:text-primary"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {contact.phone}
            </Link>
          </div>
          <div className="flex gap-3">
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
      </Container>
      <Container className="relative mt-8 border-t border-white/5 pt-6">
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-500 md:flex-row">
          <div>© {new Date().getFullYear()} {site.author.name}. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span>Built with</span>
            <span className="text-primary">Next.js</span>
            <span>•</span>
            <span className="text-primary">Tailwind CSS</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}

