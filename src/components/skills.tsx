import { cursorPayload, SkillGroup } from "@/data/site";
import { Container } from "./container";

type SkillsSectionProps = {
  previewCount?: number;
  title?: string;
  subtitle?: string;
};

export function SkillsSection({
  previewCount,
  title = "Skills",
  subtitle,
}: SkillsSectionProps) {
  const groups = cursorPayload.skills.groups;
  const items = previewCount
    ? groups
        .flatMap((group) => group.items.map((item) => ({ ...item, group: group.name })))
        .slice(0, previewCount)
    : null;

  return (
    <section className="py-16">
      <Container className="space-y-8">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
          {subtitle && <p className="text-lg text-slate-300">{subtitle}</p>}
        </div>
        {items ? (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {items.map((item, idx) => (
              <div
                key={`${item.group}-${item.name}`}
                className="card group rounded-xl p-5 text-sm transition-all duration-300"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {item.group}
                </div>
                <div className="mb-2 text-base font-bold text-white transition-colors group-hover:text-primary">
                  {item.name}
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-primary/30">
                  {item.level}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {groups.map((group: SkillGroup) => (
              <div key={group.name} className="card rounded-xl p-6 transition-all duration-300">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary ring-1 ring-primary/30">
                  {group.name}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className="group/skill inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all duration-200 hover:border-primary/30 hover:bg-primary/10 hover:text-primary"
                    >
                      <span>{item.name}</span>
                      <span className="text-primary/60">•</span>
                      <span className="text-primary/80">{item.level}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

