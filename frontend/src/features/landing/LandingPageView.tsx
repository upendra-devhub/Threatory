"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ShieldCheck, Link2, User, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth";

export function LandingPageView() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isLoading, isAuthenticated, router]);

  return (
    <div data-theme="dark" className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      {/* Top Navigation Bar */}
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-none p-1"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-none border border-line-strong bg-background text-ink">
            <ShieldCheck className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
          </div>
          <span className="font-sg text-xl font-bold tracking-tight text-foreground">
            Threatory
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/signin"
            className="text-sm font-semibold text-muted-foreground hover:text-foreground px-3 py-2 transition-colors"
          >
            Sign in
          </Link>
          <Button
            asChild
            className="rounded-none bg-brand hover:bg-brand-hover text-ink font-medium px-5 py-2.5 text-sm transition-all"
          >
            <Link href="/signup">Get started</Link>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16 space-y-20">
        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="font-sg text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.15]">
            See what a link, a profile or a website{" "}
            <span className="text-ink underline decoration-brand decoration-2 underline-offset-8 block sm:inline">is really exposing.</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Threatory runs real security checks and explains every result in plain language, with the evidence behind it and what to do next.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              asChild
              className="h-12 w-full sm:w-auto px-8 rounded-none bg-brand hover:bg-brand-hover text-ink font-semibold text-sm transition-all"
            >
              <Link href="/signup">Create free account</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 w-full sm:w-auto px-8 rounded-none border-line bg-transparent hover:bg-muted text-foreground font-semibold text-sm transition-all"
            >
              <Link href="/signin">Sign in</Link>
            </Button>
          </div>

          <p className="text-xs text-muted-foreground font-normal">
            No ads. Rule-based and explainable. Privacy reports keep masked results only.
          </p>
        </section>

        {/* Three Capabilities Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: URL Analyzer */}
          <div className="rounded-none border border-border bg-card p-8 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-none border border-sev-low/40 bg-sev-low/10 text-sev-low-text">
              <Link2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-sg text-xl font-bold tracking-tight text-foreground">
              Check a link
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              See why a URL looks like phishing, without ever opening it.
            </p>
          </div>

          {/* Card 2: Privacy Analyzer */}
          <div className="rounded-none border border-border bg-card p-8 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-none border border-sev-none/40 bg-sev-none/10 text-sev-none-text">
              <User className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-sg text-xl font-bold tracking-tight text-foreground">
              Review your privacy
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Scan GitHub READMEs, docs, and handles for leaked tokens, emails, phone numbers, or card numbers before you push. Everything is masked.
            </p>
          </div>

          {/* Card 3: Website Auditor */}
          <div className="rounded-none border border-border bg-card p-8 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-none border border-sev-medium/40 bg-sev-medium/10 text-sev-medium-text">
              <Globe className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-sg text-xl font-bold tracking-tight text-foreground">
              Audit your website
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Check HTTPS, security headers, cookies and DNS for a site you are allowed to test.
            </p>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="space-y-10">
          <div className="text-center">
            <h2 className="font-sg text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              How it works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="flex items-start gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-brand text-ink font-jb font-bold text-sm">
                1
              </div>
              <div className="space-y-1">
                <h3 className="font-sg text-base font-bold text-foreground">Submit</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Paste a link, a GitHub README or handle, or a website you own.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-brand text-ink font-jb font-bold text-sm">
                2
              </div>
              <div className="space-y-1">
                <h3 className="font-sg text-base font-bold text-foreground">Review the evidence</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Every finding shows what was checked, what was found and why it matters.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-brand text-ink font-jb font-bold text-sm">
                3
              </div>
              <div className="space-y-1">
                <h3 className="font-sg text-base font-bold text-foreground">Act on it</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Follow clear recommendations and reopen your reports any time.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-foreground font-bold text-sm">
            <ShieldCheck className="h-4 w-4 text-ink" aria-hidden="true" />
            <span>Threatory</span>
          </div>
          <p>Results are rule-based assessments, not guarantees of safety.</p>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/help" className="hover:text-foreground transition-colors">
            Help and limits
          </Link>
          <Link href="/signin" className="hover:text-foreground transition-colors">
            Sign in
          </Link>
        </div>
      </footer>
    </div>
  );
}
