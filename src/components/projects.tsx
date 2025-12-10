import Link from "next/link";
import { cursorPayload, Project } from "@/data/site";
import { Container } from "./container";

type ProjectsProps = {
  title?: string;
  description?: string;
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="card group flex flex-col gap-5 rounded-xl p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary ring-1 ring-primary/20">
            {project.role}
          </div>
          <h3 className="text-xl font-bold text-white">
            {project.title}
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.tech_stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary ring-1 ring-primary/20"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      <p className="text-sm leading-relaxed text-slate-300">{project.summary}</p>
      <ul className="flex flex-col gap-2.5 text-sm text-slate-200">
        {project.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 items-center justify-center">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            <span className="flex-1">{feature}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2 text-xs">
        {project.tech_stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-medium text-slate-400"
          >
            {tech}
          </span>
        ))}
      </div>
      {(project.repo || project.demo) && (
        <div className="flex gap-4 border-t border-white/5 pt-4 text-sm">
          {project.repo && (
            <Link
              href={project.repo}
              className="flex items-center gap-2 font-medium text-primary transition-colors hover:text-white"
            >
              <span>View Repo</span>
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          )}
          {project.demo && (
            <Link
              href={project.demo}
              className="flex items-center gap-2 font-medium text-primary transition-colors hover:text-white"
            >
              <span>Live Demo</span>
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export function ProjectsSection({ title, description }: ProjectsProps) {
  const projectsPage = cursorPayload.pages.find((p) => p.type === "projects");
  const projects = projectsPage?.projects ?? [];

  return (
    <section className="py-16">
      <Container className="space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold md:text-4xl">{title ?? "Projects"}</h2>
            <p className="max-w-2xl text-lg text-slate-300">
              {description ??
                "Selected work across AI, microservices, and product engineering."}
            </p>
          </div>
          <Link
            href="/resume"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-white"
          >
            <span>View resume</span>
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}

