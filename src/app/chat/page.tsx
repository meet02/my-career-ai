import { Container } from "@/components/container";
import { ChatWidgetShell } from "@/components/chat-widget";
import { cursorPayload } from "@/data/site";

export default function ChatPage() {
  const chatPage = cursorPayload.pages.find((p) => p.type === "chat");
  if (!chatPage) return null;

  return (
    <div className="space-y-8 pt-8 pb-16">
      <Container className="space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary ring-1 ring-primary/30">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
          </span>
          Chatbot
        </span>
        <h1 className="text-4xl font-bold md:text-5xl">{chatPage.title}</h1>
        <p className="max-w-2xl text-lg text-slate-300 leading-relaxed">{chatPage.intro_text}</p>
      </Container>
      <ChatWidgetShell />
    </div>
  );
}

