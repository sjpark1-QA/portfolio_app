import { contact, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#070d18] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <p className="text-sm text-muted">{site.copyright}</p>
        <div className="flex gap-6">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-muted transition hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={contact.blog}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-muted transition hover:text-accent"
          >
            Blog
          </a>
        </div>
      </div>
    </footer>
  );
}
