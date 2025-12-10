import { Container } from "@/components/container";
import { ContactCard } from "@/components/contact-card";

export default function ContactPage() {
  return (
    <div className="space-y-8 pt-8 pb-16">
      <Container className="space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary ring-1 ring-primary/30">
          Contact
        </span>
        <h1 className="text-4xl font-bold md:text-5xl">Get in touch</h1>
        <p className="max-w-2xl text-lg text-slate-300 leading-relaxed">
          Reach out for collaborations, interviews, or backend/AI projects.
        </p>
      </Container>
      <ContactCard />
    </div>
  );
}

