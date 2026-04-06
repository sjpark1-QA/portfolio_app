"use client";

import { experiences } from "@/lib/content";
import { useState } from "react";

export function Experience() {
  const [openId, setOpenId] = useState<number | null>(0);

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-b border-border px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Experience
        </h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          경력
        </p>
        <p className="mt-4 max-w-2xl text-muted">
          타임라인으로 요약하고, 항목을 눌러 상세 업무를 확인할 수 있습니다.
        </p>

        <ol className="relative mt-14 space-y-0 border-l border-border pl-8">
          {experiences.map((exp, i) => {
            const isOpen = openId === i;
            return (
              <li key={exp.company} className="relative pb-12 last:pb-0">
                <span
                  className="absolute -left-[9px] top-1.5 h-[11px] w-[11px] rounded-full border-2 border-accent bg-background ring-4 ring-accent/20"
                  aria-hidden
                />
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : i)}
                  className="w-full rounded-xl border border-border bg-surface/80 p-5 text-left transition hover:border-accent/40 hover:bg-surface-elevated/80"
                  aria-expanded={isOpen}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <span className="text-lg font-semibold text-foreground">
                        {exp.company}
                      </span>
                      <p className="mt-1 text-sm font-medium text-accent">{exp.role}</p>
                    </div>
                    <time className="shrink-0 text-sm tabular-nums text-muted">
                      {exp.period}
                    </time>
                  </div>
                  <ul className="mt-4 list-disc space-y-1 pl-4 text-sm text-muted">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs font-medium text-muted">
                    {isOpen ? "상세 닫기" : "상세 보기"}
                  </p>
                </button>
                {isOpen && (
                  <div className="mt-3 rounded-xl border border-dashed border-border bg-background/60 p-5 text-sm leading-relaxed text-muted">
                    {exp.detail}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
