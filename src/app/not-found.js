import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-medium tracking-[0.22em] text-violet-400 uppercase">
        404 / Page Not Found
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-stone-50 sm:text-6xl">
        Lost in the architecture.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-400">
        The page you are looking for does not exist or has been moved. Let&apos;s
        take you back to the portfolio.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-stone-50 transition hover:border-violet-400/40 hover:bg-violet-500/10"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>
    </main>
  );
}
