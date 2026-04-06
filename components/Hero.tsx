import { site } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="hero"
      className="scroll-mt-24 border-b border-border bg-gradient-to-b from-[#0f1a2e] to-background px-4 pb-24 pt-32 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          QA Engineer
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {site.name}
        </h1>
        <p className="mt-4 max-w-2xl text-lg font-medium text-muted sm:text-xl">
          {site.role}
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {site.tagline}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#experience"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-accent px-6 text-sm font-semibold text-[#0b1220] shadow-[0_0_0_1px_rgba(56,189,248,0.4)] transition hover:brightness-110"
          >
            경력 보기
          </a>
          <a
            href={site.resumePath}
            download
            className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-surface px-6 text-sm font-semibold text-foreground transition hover:border-accent/50 hover:bg-surface-elevated"
          >
            이력서 다운로드
          </a>
        </div>
      </div>
    </section>
  );
}
