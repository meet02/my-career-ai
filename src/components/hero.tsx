import Image from "next/image";
import { Container } from "./container";
import { cursorPayload } from "@/data/site";

export function Hero() {
  const home = cursorPayload.pages.find((p) => p.type === "home");
  const hero = home?.hero;
  if (!hero) return null;

  return (
    <section className="relative pb-24 pt-20 md:pt-28">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/8 blur-[120px]" />
        <div className="absolute right-1/4 top-1/3 h-80 w-80 rounded-full bg-accent/8 blur-[100px]" />
      </div>
      <Container className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary ring-1 ring-primary/20">
            Backend • AI • Microservices
          </div>
          <div className="space-y-6">
            <h1 className="text-5xl font-bold leading-[1.1] tracking-tight md:text-6xl lg:text-7xl">
              {hero.headline}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
              {hero.subhead}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {home.sections
              ?.find((s) => s.type === "highlights")
              ?.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-200 backdrop-blur-sm transition-colors hover:border-primary/20 hover:bg-white/10"
                >
                  <div className="flex h-1.5 w-1.5 shrink-0 items-center justify-center">
                    <span className="absolute h-2 w-2 rounded-full bg-primary/30" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-primary" />
                  </div>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
          </div>
        </div>
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md">
            <div className="absolute -left-6 -top-6 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -right-4 -bottom-4 h-24 w-24 rounded-full bg-accent/8 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl ring-1 ring-white/5">
              <Image
                src={hero.portrait}
                alt={cursorPayload.site.author.name}
                width={480}
                height={560}
                className="h-auto w-full object-cover"
                priority
                style={{ aspectRatio: "480/560" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050913]/40 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

