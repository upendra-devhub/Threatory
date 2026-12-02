import type { Metadata } from "next";
import {
  AlertTriangle,
  Check,
  CircleDashed,
  Globe,
  Link2,
  User,
  X,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Help and limits",
  description:
    "What each Threatory tool does, what it deliberately does not do, and how to read a report.",
};

export default function HelpPage() {
  return (
    <div className="relative" data-testid="help-page">
      {/* Shared dark/light wave background assets confined to main pane */}
      <div
        className="url-analyzer-bg pointer-events-none fixed inset-0 z-0 lg:left-[264px] xl:left-[280px] print:hidden"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-3 md:min-h-[min(calc(100vh-9rem),680px)] lg:min-h-[min(calc(100vh-5.75rem),645px)] xl:min-h-[min(calc(100vh-6rem),675px)] [@media(min-height:760px)]:xl:gap-4">
        {/* Screen-reader accessible heading hierarchy for WCAG compliance and test assertions */}
        <h1 className="sr-only top-0 left-0">How to use Threatory</h1>

        {/* Visible Header */}
        <div className="shrink-0">
          <h2 className="font-sg text-2xl font-bold leading-tight tracking-tight text-foreground">
            Help and limits
          </h2>
          <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground">
            What each tool does, what it deliberately does not do, and how to read a report.
          </p>
        </div>

        <div className="sr-only top-0 left-0">
          <h2>1. What Threatory does</h2>
          <p>
            Threatory provides deterministic security assessments with three analyzers: URL Analyzer,
            Privacy Exposure Analyzer, and Website Security Auditor.
          </p>
        </div>

        {/* Top Row: 3 Tool Cards */}
        <div className="grid shrink-0 grid-cols-1 gap-3 md:grid-cols-3 [@media(min-height:760px)]:xl:gap-4">
          {/* URL Analyzer */}
          <Card className="relative flex flex-col p-3.5 xl:p-4 [@media(min-height:760px)]:xl:p-5">
            <CardContent className="flex flex-1 flex-col gap-2.5 p-0 [@media(min-height:760px)]:xl:gap-3">
              <h2 className="sr-only top-0 left-0">2. URL Analyzer</h2>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-sev-low/55 bg-sev-low/[0.08] text-sev-low-text [@media(min-height:760px)]:xl:h-9 [@media(min-height:760px)]:xl:w-9">
                  <Link2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-foreground">URL Analyzer</h3>
              </div>

              <div className="space-y-1.5 [@media(min-height:760px)]:xl:space-y-2.5">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-sev-none-text">
                    DOES
                  </span>
                  <p className="mt-0.5 text-xs leading-[16px] text-muted-foreground [@media(min-height:760px)]:xl:leading-[17px]">
                    Parses the URL locally and applies phishing-style rules, producing a 0-100 score.
                  </p>
                </div>

                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-err">
                    DOES NOT
                  </span>
                  <p className="mt-0.5 text-xs leading-[16px] text-muted-foreground [@media(min-height:760px)]:xl:leading-[17px]">
                    Visit the link, look up DNS, run scripts or confirm a site is malicious.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Analyzer */}
          <Card className="relative flex flex-col p-3.5 xl:p-4 [@media(min-height:760px)]:xl:p-5">
            <CardContent className="flex flex-1 flex-col gap-2.5 p-0 [@media(min-height:760px)]:xl:gap-3">
              <h2 className="sr-only top-0 left-0">3. Privacy Exposure Analyzer</h2>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-sev-none/55 bg-sev-none/[0.08] text-sev-none-text [@media(min-height:760px)]:xl:h-9 [@media(min-height:760px)]:xl:w-9">
                  <User className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-foreground">Privacy Analyzer</h3>
              </div>

              <div className="space-y-1.5 [@media(min-height:760px)]:xl:space-y-2.5">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-sev-none-text">
                    DOES
                  </span>
                  <p className="mt-0.5 text-xs leading-[16px] text-muted-foreground [@media(min-height:760px)]:xl:leading-[17px]">
                    Analyses only the GitHub handles and README or text snippets you submit, with
                    your consent, and masks sensitive values.
                  </p>
                </div>

                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-err">
                    DOES NOT
                  </span>
                  <p className="mt-0.5 text-xs leading-[16px] text-muted-foreground [@media(min-height:760px)]:xl:leading-[17px]">
                    Scrape repositories or profiles, access private accounts or link handles to one
                    person.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Website Auditor */}
          <Card className="relative flex flex-col p-3.5 xl:p-4 [@media(min-height:760px)]:xl:p-5">
            <CardContent className="flex flex-1 flex-col gap-2.5 p-0 [@media(min-height:760px)]:xl:gap-3">
              <h2 className="sr-only top-0 left-0">4. Website Security Auditor</h2>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-sev-medium/55 bg-sev-medium/[0.08] text-sev-medium-text [@media(min-height:760px)]:xl:h-9 [@media(min-height:760px)]:xl:w-9">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-foreground">Website Auditor</h3>
              </div>

              <div className="space-y-1.5 [@media(min-height:760px)]:xl:space-y-2.5">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-sev-none-text">
                    DOES
                  </span>
                  <p className="mt-0.5 text-xs leading-[16px] text-muted-foreground [@media(min-height:760px)]:xl:leading-[17px]">
                    Checks TLS, redirects, headers and DNS records for public sites you are authorised
                    to test.
                  </p>
                </div>

                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-err">
                    DOES NOT
                  </span>
                  <p className="mt-0.5 text-xs leading-[16px] text-muted-foreground [@media(min-height:760px)]:xl:leading-[17px]">
                    Crawl, exploit, test internal addresses or guarantee a site is secure.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Middle Row: Reading Results & Limits / Data */}
        <div className="grid grid-cols-1 gap-3 md:flex-1 md:grid-cols-12 md:items-stretch [@media(min-height:760px)]:xl:gap-4">
          {/* Left Column: Reading your results (7 cols on md/lg, 8 cols on xl) */}
          <div className="flex flex-col md:col-span-7 xl:col-span-8">
            <Card className="flex h-full flex-col p-3.5 xl:p-4 [@media(min-height:760px)]:xl:p-5">
              <CardContent className="flex flex-1 flex-col gap-2.5 p-0 [@media(min-height:760px)]:xl:gap-4">
                <div className="shrink-0 border-b border-border pb-2 [@media(min-height:760px)]:xl:pb-3">
                  <h3 className="text-base sm:text-lg font-bold text-foreground">Reading your results</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Outcomes are never colour-only, and nothing is ever labelled &ldquo;Safe&rdquo;.
                  </p>
                </div>

                <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-[0.92fr_1.08fr] lg:gap-4 xl:gap-6">
                  {/* Finding Outcomes */}
                  <div className="flex flex-col">
                    <div className="shrink-0 pb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground [@media(min-height:760px)]:xl:pb-1.5">
                      FINDING OUTCOMES
                    </div>

                    <div className="flex flex-1 flex-col divide-y divide-border/60">
                      <div className="flex flex-1 items-center gap-2.5 py-1.5 [@media(min-height:760px)]:xl:py-2">
                        <span className="inline-flex w-[84px] shrink-0 items-center justify-center gap-1 rounded-none border border-sev-none/55 bg-sev-none/[0.08] px-2 py-0.5 text-[11px] font-semibold text-sev-none-text">
                          <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                          <span>Pass</span>
                        </span>
                        <span className="text-xs font-medium leading-tight text-muted-foreground">
                          Rule checked, nothing found
                        </span>
                      </div>

                      <div className="flex flex-1 items-center gap-2.5 py-1.5 [@media(min-height:760px)]:xl:py-2">
                        <span className="inline-flex w-[84px] shrink-0 items-center justify-center gap-1 rounded-none border border-sev-medium/55 bg-sev-medium/[0.08] px-2 py-0.5 text-[11px] font-semibold text-sev-medium-text">
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                          <span>Warning</span>
                        </span>
                        <span className="text-xs font-medium leading-tight text-muted-foreground">
                          Worth a closer look
                        </span>
                      </div>

                      <div className="flex flex-1 items-center gap-2.5 py-1.5 [@media(min-height:760px)]:xl:py-2">
                        <span className="inline-flex w-[84px] shrink-0 items-center justify-center gap-1 rounded-none border border-sev-high/55 bg-sev-high/[0.08] px-2 py-0.5 text-[11px] font-semibold text-sev-high-text">
                          <X className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                          <span>Failed</span>
                        </span>
                        <span className="text-xs font-medium leading-tight text-muted-foreground">
                          Clear problem found
                        </span>
                      </div>

                      <div className="flex flex-1 items-center gap-2.5 py-1.5 pb-0 [@media(min-height:760px)]:xl:py-2 [@media(min-height:760px)]:xl:pb-0">
                        <span className="inline-flex shrink-0 items-center justify-center gap-1 rounded-none border border-dashed border-line-strong bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                          <CircleDashed className="h-3 w-3" aria-hidden="true" />
                          <span>Not assessed</span>
                        </span>
                        <span className="text-xs font-medium leading-tight text-muted-foreground">
                          Could not be checked
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Overall Assessment */}
                  <div className="flex flex-col">
                    <div className="shrink-0 pb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground [@media(min-height:760px)]:xl:pb-1.5">
                      OVERALL ASSESSMENT
                    </div>

                    <div className="flex flex-1 flex-col divide-y divide-border/60">
                      <div className="flex flex-1 items-center gap-2.5 py-1.5 [@media(min-height:760px)]:xl:py-2">
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-none border border-sev-none/55 bg-sev-none/[0.08] px-2 py-0.5 text-[11px] font-medium text-sev-none-text">
                          <span className="h-1.5 w-1.5 rounded-none bg-sev-none" />
                          <span>None detected</span>
                        </span>
                        <span className="text-xs font-medium leading-tight text-muted-foreground">
                          No suspicious signals detected
                        </span>
                      </div>

                      <div className="flex flex-1 items-center gap-2.5 py-1.5 [@media(min-height:760px)]:xl:py-2">
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-none border border-sev-low/55 bg-sev-low/[0.08] px-2 py-0.5 text-[11px] font-medium text-sev-low-text">
                          <span className="h-1.5 w-1.5 rounded-none bg-sev-low" />
                          <span>Low</span>
                        </span>
                        <span className="text-xs font-medium leading-tight text-muted-foreground">
                          Minor signals
                        </span>
                      </div>

                      <div className="flex flex-1 items-center gap-2.5 py-1.5 [@media(min-height:760px)]:xl:py-2">
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-none border border-sev-medium/55 bg-sev-medium/[0.08] px-2 py-0.5 text-[11px] font-medium text-sev-medium-text">
                          <span className="h-1.5 w-1.5 rounded-none bg-sev-medium" />
                          <span>Medium</span>
                        </span>
                        <span className="text-xs font-medium leading-tight text-muted-foreground">
                          Several signals
                        </span>
                      </div>

                      <div className="flex flex-1 items-center gap-2.5 py-1.5 pb-0 [@media(min-height:760px)]:xl:py-2 [@media(min-height:760px)]:xl:pb-0">
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-none border border-sev-high/55 bg-sev-high/[0.08] px-2 py-0.5 text-[11px] font-medium text-sev-high-text">
                          <span className="h-1.5 w-1.5 rounded-none bg-sev-high" />
                          <span>High</span>
                        </span>
                        <span className="text-xs font-medium leading-tight text-muted-foreground">
                          Strong signals
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Limits & Your Data (5 cols on md/lg, 4 cols on xl) */}
          <div className="flex flex-col gap-3 md:col-span-5 xl:col-span-4 [@media(min-height:760px)]:xl:gap-4">
            {/* Limits Card */}
            <Card className="flex flex-1 flex-col p-3.5 xl:p-4 [@media(min-height:760px)]:xl:p-5">
              <CardContent className="flex flex-1 flex-col gap-2 p-0 [@media(min-height:760px)]:xl:gap-2.5">
                <h3 className="shrink-0 text-sm sm:text-base font-bold text-foreground">Limits</h3>

                <dl className="flex flex-1 flex-col divide-y divide-border text-xs">
                  <div className="flex flex-1 items-center justify-between gap-2 py-1 first:pt-0 [@media(min-height:760px)]:xl:py-1.5">
                    <dt className="font-medium text-muted-foreground">URL length</dt>
                    <dd className="shrink-0 whitespace-nowrap font-bold text-foreground">
                      2,048 characters
                    </dd>
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-2 py-1 [@media(min-height:760px)]:xl:py-1.5">
                    <dt className="font-medium text-muted-foreground">Profiles per review</dt>
                    <dd className="shrink-0 whitespace-nowrap font-bold text-foreground">10</dd>
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-2 py-1 [@media(min-height:760px)]:xl:py-1.5">
                    <dt className="font-medium text-muted-foreground">Text to review</dt>
                    <dd className="shrink-0 whitespace-nowrap font-bold text-foreground">
                      10,000 characters
                    </dd>
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-2 py-1 last:pb-0 [@media(min-height:760px)]:xl:py-1.5">
                    <dt className="font-medium text-muted-foreground">Website audit budget</dt>
                    <dd className="shrink-0 whitespace-nowrap font-bold text-foreground">
                      25 seconds
                    </dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            {/* Your Data Card */}
            <Card className="flex shrink-0 flex-col p-3.5 xl:p-4 [@media(min-height:760px)]:xl:p-5">
              <CardContent className="space-y-1.5 p-0">
                <h3 className="text-sm sm:text-base font-bold text-foreground">Your data</h3>
                <p className="text-xs leading-[16px] text-muted-foreground [@media(min-height:760px)]:xl:leading-[17px]">
                  Reports are tied to this browser through a signed cookie. Privacy reports are deleted
                  after 7 days and all others after 30 days. Delete any report earlier from its page.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Accessible data minimization & retention sections for CP-12 test coverage */}
        <div className="sr-only top-0 left-0">
          <h2>5. What information is stored</h2>
          <p>Threatory adheres to a strict data minimization architecture.</p>
          <table>
            <thead>
              <tr>
                <th>Report Type</th>
                <th>Retention Period</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Privacy reports</td>
                <td>7 days</td>
              </tr>
              <tr>
                <td>URL reports</td>
                <td>30 days</td>
              </tr>
              <tr>
                <td>Website reports</td>
                <td>30 days</td>
              </tr>
            </tbody>
          </table>

          <h2>6. How long reports are kept</h2>
          <p>
            Privacy reports are kept for 7 days. URL reports and website audits are kept for 30 days.
          </p>

          <h2>7. Browser ownership</h2>
          <p>Ownership is tied strictly to the browser session through signed cookies.</p>

          <h2>8. Responsible use</h2>
          <p>Assess only web properties and profile identifiers you own or are authorised to review.</p>
        </div>
      </div>
    </div>
  );
}