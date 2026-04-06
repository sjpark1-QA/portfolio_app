import { qaExpertise } from "@/lib/content";

export function QAExpertise() {
  return (
    <section
      id="qa"
      className="scroll-mt-24 border-b border-border px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Expertise
        </h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          QA 전문 역량
        </p>
        <p className="mt-4 max-w-2xl text-muted">
          현장에서 반복해 온 핵심 역량을 카드로 정리했습니다.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {qaExpertise.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-border bg-gradient-to-br from-surface to-background p-6 transition hover:border-accent/30"
            >
              <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
