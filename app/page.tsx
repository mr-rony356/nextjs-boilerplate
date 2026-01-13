import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <main className="flex flex-col items-center justify-center gap-8 px-4 py-16 text-center">
        <h1 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-6xl">
          Next.js 15 Boilerplate
        </h1>
        <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-400">
          A modern, production-ready Next.js boilerplate with App Router, Tailwind CSS v4, 
          Shadcn/UI, Drizzle ORM, Neon Postgres, Zod validation, and Auth.js v5.
        </p>
        
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-200"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-50 dark:hover:bg-slate-700"
          >
            View on GitHub
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-50">
              Next.js 15
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              App Router with Server Actions, Partial Prerendering, and new caching defaults
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-50">
              Tailwind CSS v4
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              High-performance engine with CSS-first configuration
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-50">
              Shadcn/UI
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Beautiful, accessible components built with Radix UI
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-50">
              Drizzle ORM
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Type-safe SQL ORM with migrations and schema generation
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-50">
              Neon Postgres
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Serverless Postgres with database branching
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-50">
              Auth.js v5
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Next-generation authentication with universal auth() function
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
