import { Hero } from "@/components/hero";
import { SkillsSection } from "@/components/skills";
import { ProjectsSection } from "@/components/projects";
import { ResumeSection } from "@/components/resume";

export default function Home() {
  return (
    <>
      <Hero />
      <SkillsSection
        previewCount={6}
        title="Core strengths"
        subtitle="Backend, microservices, document intelligence, and AI-powered workflows."
      />
      <ProjectsSection description="Selected projects spanning AI, microservices, and analytics." />
      <ResumeSection />
    </>
  );
}
