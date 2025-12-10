import { Container } from "@/components/container";
import { SkillsSection } from "@/components/skills";
import { cursorPayload } from "@/data/site";

export default function AboutPage() {
  const aboutPage = cursorPayload.pages.find((p) => p.type === "about");
  if (!aboutPage) return null;

  return (
    <div className="space-y-12 pb-16">
      <section className="pt-8">
        <Container className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary ring-1 ring-primary/30">
            About Me
          </span>
          <h1 className="text-4xl font-bold md:text-5xl">{aboutPage.title}</h1>
          <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-slate-300">
            <p>{aboutPage.content_markdown}</p>
          </div>
        </Container>
      </section>
      <SkillsSection title="Skills & Tools" subtitle="Grouped by focus area" />
    </div>
  );
}

