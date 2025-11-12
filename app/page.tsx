import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="w-full">
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
            Better Auth Demo
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Next.js 16 + Better Auth + Email/Password Authentication
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h2 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Welcome to Better Auth
          </h2>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            A modern authentication library for TypeScript. Sign up to get started or sign in if you already have an account.
          </p>

          <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-900">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Features:
            </h3>
            <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
              <li>✓ Email and password authentication</li>
              <li>✓ Protected routes with middleware</li>
              <li>✓ Session management</li>
              <li>✓ SQLite database</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <Link
            href="/sign-up"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-zinc-900 px-5 text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 md:w-[158px]"
          >
            Sign up
          </Link>
          <Link
            href="/sign-in"
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
          >
            Sign in
          </Link>
        </div>
      </main>
    </div>
  );
}
