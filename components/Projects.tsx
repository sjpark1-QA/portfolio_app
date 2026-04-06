"use client";

import { projects } from "@/lib/content";
import { useState } from "react";

export function Projects() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b border-border bg-surface/50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Projects
        </h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          프로젝트
        </p>
        <p className="mt-4 max-w-2xl text-muted">
          카드에서 요약을 보고, 클릭하면 상세·성과를 펼칩니다.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => {
            const isOpen = openId === i;
            return (
              <article
                key={p.title}
                className="flex flex-col rounded-2xl border border-border bg-background/80 p-6 shadow-[0_0_0_1px_rgba(148,163,184,0.06)]"
              >
                <h3 className="text-xl font-bold tracking-tight text-foreground">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
                <dl className="mt-5 space-y-2 text-sm">
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-medium text-foreground">역할</dt>
                    <dd className="text-muted">{p.role}</dd>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <dt className="w-full font-medium text-foreground">기술</dt>
                    <dd className="flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-border bg-surface px-2 py-0.5 text-xs text-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <dt className="shrink-0 font-medium text-foreground">성과</dt>
                    <dd className="text-muted">{p.outcome}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : i)}
                  className="mt-6 inline-flex items-center text-sm font-semibold text-accent transition hover:underline"
                  aria-expanded={isOpen}
                >
                  {isOpen ? "상세 접기" : "상세 정보"}
                </button>
                {isOpen && (
                  <p className="mt-4 rounded-lg border border-border bg-surface p-4 text-sm leading-relaxed text-muted">
                    {p.detail}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
