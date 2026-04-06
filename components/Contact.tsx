"use client";

import { contact } from "@/lib/content";
import { useCallback, useState } from "react";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, []);

  return (
    <section
      id="contact"
      className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Contact
        </h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          연락처
        </p>
        <p className="mt-4 max-w-2xl text-muted">
          이메일 복사와 외부 링크로 이어집니다.
        </p>

        <div className="mt-12 max-w-xl rounded-2xl border border-border bg-surface/60 p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-1 block text-lg font-semibold text-foreground underline-offset-4 hover:text-accent hover:underline"
              >
                {contact.email}
              </a>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className="h-11 shrink-0 rounded-lg border border-border bg-background px-4 text-sm font-semibold text-foreground transition hover:border-accent/50"
            >
              {copied ? "복사됨" : "이메일 복사"}
            </button>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:gap-6">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              GitHub →
            </a>
            <a
              href={contact.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              기술 블로그 →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
