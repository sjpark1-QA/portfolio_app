import { about } from "@/lib/content";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-b border-border px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          About
        </h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          About Me
        </p>
        <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap gap-2">
          {about.keywords.map((kw) => (
            <li
              key={kw}
              className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground"
            >
              {kw}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
