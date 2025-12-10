import { cursorPayload } from "@/data/site";
import { Container } from "./container";

export function ChatWidgetShell() {
  const chatPage = cursorPayload.pages.find((p) => p.type === "chat");
  const chatbot = cursorPayload.chatbot;
  if (!chatPage) return null;

  return (
    <section className="py-16">
      <Container className="grid gap-8 md:grid-cols-[1fr_0.85fr] md:items-start">
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold md:text-4xl">{chatPage.title}</h2>
            <p className="text-lg text-slate-300 leading-relaxed">{chatPage.intro_text}</p>
          </div>
          <div className="card rounded-2xl p-6">
            <div className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
              How it works
            </div>
            <p className="mb-4 text-sm leading-relaxed text-slate-300">
              This UI calls <code className="rounded bg-primary/20 px-1.5 py-0.5 text-xs font-mono text-primary">/api/chat</code> with{" "}
              <code className="rounded bg-primary/20 px-1.5 py-0.5 text-xs font-mono text-primary">sessionId</code>,{" "}
              <code className="rounded bg-primary/20 px-1.5 py-0.5 text-xs font-mono text-primary">message</code>, and optional{" "}
              <code className="rounded bg-primary/20 px-1.5 py-0.5 text-xs font-mono text-primary">mode</code>. Wire it to your NestJS
              orchestrator to enable resume Q&A with citations.
            </p>
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 font-mono text-xs text-slate-200">
              <div className="text-primary">POST</div>
              <div className="mt-1">{chatbot.api_contract.chat_endpoint}</div>
              <div className="mt-2 text-slate-400">Body:</div>
              <div className="mt-1 text-slate-300">{"{ sessionId, message, mode? }"}</div>
            </div>
          </div>
          <div className="card rounded-2xl p-6">
            <div className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
              Modes
            </div>
            <div className="flex flex-wrap gap-2.5">
              {chatbot.modes.map((mode) => (
                <span
                  key={mode}
                  className={`rounded-lg px-4 py-2 text-sm font-medium ring-1 transition-all duration-200 ${
                    mode === chatbot.default_mode
                      ? "bg-gradient-to-r from-primary/20 to-accent/20 text-primary ring-primary/40 shadow-lg shadow-primary/10"
                      : "bg-white/5 text-slate-200 ring-white/10 hover:border-primary/20 hover:ring-primary/20"
                  }`}
                >
                  {mode}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
              Quick prompts
            </div>
            <div className="flex flex-wrap gap-2.5">
              {chatbot.ui.quick_prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="group rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-left text-sm text-slate-200 transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="card rounded-2xl p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-primary">
                Chat prototype
              </div>
              <div className="mt-1 text-xl font-bold text-white">
                {chatPage.title}
              </div>
            </div>
            <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-primary/30">
              UI only
            </span>
          </div>
          <div className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary">
                You
              </div>
              <div className="text-sm text-slate-100">
                Which projects highlight my AI experience?
              </div>
            </div>
            <div className="rounded-xl border border-primary/20 bg-gradient-to-br from-primary/10 to-accent/10 p-4">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary">
                Bot
              </div>
              <div className="text-sm text-slate-100">
                Stact AI (LangChain, GPT-4, ChromaDB) and Enactify (analytics +
                interactive PDFs). Connect the backend to see live answers.
              </div>
            </div>
            <div className="rounded-lg border border-white/5 bg-white/5 p-3 text-xs text-slate-400">
              Wire this component to your API handler to stream real answers and sources.
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

