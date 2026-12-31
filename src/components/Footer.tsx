import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-5xl flex-col gap-2 px-6 pb-10 pt-4 font-mono text-xs text-faint sm:flex-row sm:justify-between">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <span>Built with Next.js · {site.location}</span>
    </footer>
  );
}
