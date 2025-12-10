import Link from "next/link";
import { cursorPayload } from "@/data/site";
import { Container } from "./container";

type ResumeEntry = {
  company?: string;
  institution?: string;
  title?: string;
  degree?: string;
  period?: string;
  cgpa?: string;
  bullet_points?: readonly string[];
};

export function ResumeSection() {
  const resumePage = cursorPayload.pages.find((p) => p.type === "resume");
  if (!resumePage) return null;

  return (
    <section className="py-16">
      <Container className="space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold md:text-4xl">{resumePage.title}</h2>
            <p className="text-lg text-slate-300">
              A concise look at experience, education, and achievements.
            </p>
          </div>
          <Link
            href={resumePage.file}
            download
            className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/30"
          >
            <svg
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            {resumePage.download_text}
          </Link>
        </div>
        <div className="space-y-6">
          {resumePage.sections.map((section) => (
            <div key={section.heading} className="card rounded-2xl p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent" />
                <h3 className="text-xl font-bold text-white">{section.heading}</h3>
              </div>
              <div className="space-y-6">
                {section.entries.map((entry: ResumeEntry) => (
                  <div
                    key={entry.company ?? entry.institution}
                    className="relative border-l-2 border-primary/20 pl-6 pb-6 last:pb-0"
                  >
                    <div className="absolute -left-2 top-0 h-4 w-4 rounded-full border-2 border-primary bg-[#050913] ring-2 ring-primary/20" />
                    <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                      <div className="flex-1 space-y-1">
                        <div className="text-sm font-semibold uppercase tracking-wide text-primary">
                          {entry.company ?? entry.institution}
                        </div>
                        <div className="text-lg font-bold text-white">
                          {entry.title ?? entry.degree}
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-primary/30">
                        {entry.period ?? (entry.cgpa ? `CGPA ${entry.cgpa}` : null)}
                      </div>
                    </div>
                    {entry.bullet_points && (
                      <ul className="mt-4 space-y-2.5">
                        {entry.bullet_points.map((point: string) => (
                          <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                            <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 items-center justify-center">
                              <span className="absolute h-2 w-2 rounded-full bg-primary/30" />
                              <span className="relative h-1.5 w-1.5 rounded-full bg-primary" />
                            </span>
                            <span className="flex-1">{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

