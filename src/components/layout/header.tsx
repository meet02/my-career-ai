"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cursorPayload } from "@/data/site";
import { Container } from "../container";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/chat", label: "Chat" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-[#050913]/95 backdrop-blur-xl supports-[backdrop-filter]:bg-[#050913]/80">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-3 font-semibold transition-opacity hover:opacity-90"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary ring-1 ring-primary/20 transition-colors group-hover:bg-primary/15">
            MA
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-slate-100">
              {cursorPayload.site.title}
            </span>
            <span className="text-xs text-slate-400">
              {cursorPayload.site.author.role}
            </span>
          </div>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-4 py-2 font-medium transition-all duration-200 ${
                  active
                    ? "bg-primary/10 text-slate-50 ring-1 ring-primary/20"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </Container>
    </header>
  );
}

