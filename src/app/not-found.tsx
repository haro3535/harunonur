import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[80svh] max-w-5xl flex-col justify-center px-6">
      <p className="font-mono text-xs text-accent">404</p>
      <h1 className="mt-4 text-4xl font-medium tracking-tight">This page doesn&apos;t exist.</h1>
      <Link href="/" className="link-underline mt-6 self-start text-muted hover:text-fg">
        Back to the homepage
      </Link>
    </div>
  );
}
