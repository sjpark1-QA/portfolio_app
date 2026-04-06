import { skills } from "@/lib/content";

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-b border-border bg-surface/50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Skills
        </h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          기술 스택
        </p>
        <p className="mt-4 max-w-2xl text-muted">
          QA 업무에 바로 쓰이는 역량을 수치와 태그로 정리했습니다.
        </p>
        <ul className="mt-12 space-y-8">
          {skills.map((s) => (
            <li key={s.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-base font-semibold text-foreground">
                  {s.name}
                </span>
                {s.note && (
                  <span className="rounded-md bg-accent-dim px-2 py-0.5 text-xs font-medium text-accent">
                    {s.note}
                  </span>
                )}
              </div>
              <div
                className="mt-3 h-2 overflow-hidden rounded-full bg-surface-elevated"
                role="progressbar"
                aria-valuenow={s.level}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${s.name} 숙련도 ${s.level}%`}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-600 to-accent transition-[width] duration-500"
                  style={{ width: `${s.level}%` }}
                />
              </div>
              <p className="mt-1 text-right text-xs tabular-nums text-muted">
                {s.level}%
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
