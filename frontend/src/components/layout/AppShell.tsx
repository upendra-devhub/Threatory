"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/components/brand/ArrowIcon";
import { ThreatoryMark } from "@/components/brand/ThreatoryMark";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useAuth } from "@/features/auth";
import { cn } from "@/lib/utils";
import { ApiStatusIndicator } from "./ApiStatusIndicator";
import { isNavItemActive, NAV_GROUPS } from "./navigation";

export interface AppShellProps {
  children: ReactNode;
  statusIndicator?: ReactNode;
}

function SidebarBrand({ href = "/dashboard" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-3 px-1 py-1">
      <ThreatoryMark data-intro="brand" className="h-9 w-9 text-ink" />
      <span className="flex flex-col leading-none">
        <span className="font-sg text-[20px] leading-[24px] font-bold tracking-[-0.02em] text-ink">
          Threatory
        </span>
        <span className="mt-0.5 font-jb text-[12px] leading-[16px] font-normal text-lab">
          Digital threat analysis
        </span>
      </span>
    </Link>
  );
}

interface SidebarNavListProps {
  pathname: string;
}

function SidebarNavList({ pathname }: SidebarNavListProps) {
  return (
    <div>
      {NAV_GROUPS.map((group) => (
        <div key={group.category} className="mt-7 first:mt-6">
          <div className="px-3 font-jb text-[11.5px] font-normal uppercase tracking-[0.22em] text-lab">
            {group.category}
          </div>
          <ul className="mt-2 space-y-0.5">
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = isNavItemActive(pathname, item.href);

              return (
                <li key={item.href} data-intro="nav">
                  <Link
                    href={item.href}
                    aria-label={item.ariaLabel || item.label}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex h-[44px] items-center gap-3 rounded-none px-3 font-sg text-[17px] tracking-[-0.4px] transition-colors",
                      active
                        ? "bg-wash-2 font-[480] text-ink"
                        : "font-normal text-sub [@media(hover:hover)]:hover:bg-wash-1 [@media(hover:hover)]:hover:text-ink"
                    )}
                  >
                    {active ? (
                      <span
                        className="absolute inset-y-0 left-0 w-[2px] bg-brand"
                        aria-hidden="true"
                      />
                    ) : null}
                    <Icon
                      className="h-[18px] w-[18px] shrink-0"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

interface MobileNavListProps {
  pathname: string;
  onNavigate: () => void;
}

function MobileNavList({ pathname, onNavigate }: MobileNavListProps) {
  let rowIndex = 0;

  return (
    <div className="space-y-6">
      {NAV_GROUPS.map((group) => (
        <div key={group.category} className="space-y-2">
          <div className="font-jb text-[11.5px] font-normal uppercase tracking-[0.22em] text-lab">
            {group.category}
          </div>
          <ul className="space-y-1">
            {group.items.map((item) => {
              const active = isNavItemActive(pathname, item.href);
              const delay = `${0.08 + rowIndex * 0.06}s`;
              rowIndex += 1;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-label={item.ariaLabel || item.label}
                    aria-current={active ? "page" : undefined}
                    style={{ animationDelay: delay }}
                    className={cn(
                      "thr-menu-row flex min-h-[44px] items-center rounded-none py-1 font-sg text-[30px] leading-[34px] font-[700] tracking-[-1px] transition-colors",
                      active
                        ? "border-l-2 border-brand pl-3 text-ink"
                        : "text-sub [@media(hover:hover)]:hover:text-ink"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function AppShell({ children, statusIndicator }: AppShellProps) {
  const resolvedStatusIndicator =
    statusIndicator === undefined ? <ApiStatusIndicator /> : statusIndicator;
  const pathname = usePathname() ?? "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const sheetCloseButtonRef = useRef<HTMLButtonElement | null>(null);

  const { user, signOut } = useAuth();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  // Public landing, sign-in, and sign-up pages render standalone without sidebar shell
  const isPublicStandalone =
    pathname === "/" || pathname === "/signin" || pathname === "/signup";
  if (isPublicStandalone) {
    return <>{children}</>;
  }

  const brandHref = user ? "/dashboard" : "/";

  return (
    <div className="min-h-screen bg-background text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-none focus:border focus:border-ink focus:bg-background focus:px-3 focus:py-2 focus:font-jb focus:text-sm focus:text-ink"
      >
        Skip to main content
      </a>

      {/* Desktop sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-[264px] xl:w-[280px] lg:flex-col lg:border-r lg:border-line-soft lg:bg-background lg:px-5 lg:py-7 print:hidden">
        <div className="shrink-0">
          <SidebarBrand href={brandHref} />
        </div>

        <nav aria-label="Primary navigation" className="mt-1 flex-1 overflow-y-auto pb-6">
          <SidebarNavList pathname={pathname} />
        </nav>

        <div className="hairline-t shrink-0 pt-5">
          {user ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-line-strong bg-background font-jb text-sm font-[480] text-ink">
                  {user.email.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-jb text-[12px] leading-4 font-normal text-lab">
                    Signed in
                  </div>
                  <div
                    className="truncate font-jb text-[13.5px] leading-5 font-normal text-ink"
                    title={user.email}
                  >
                    {user.email}
                  </div>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={() => void signOut()}
                className="h-10 min-w-0 w-full rounded-none border-line-strong bg-transparent px-4 font-sg text-[16px] font-[480] text-ink [@media(hover:hover)]:hover:border-ink"
              >
                Sign out
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="font-jb text-xs text-lab">Get started with Threatory</div>
              <Button variant="default" size="sm" asChild className="h-10 min-w-0 w-full text-sm">
                <Link href="/signup">
                  <span>Create account</span>
                  <ArrowIcon />
                </Link>
              </Button>
              <Button variant="outline" size="sm" asChild className="h-10 min-w-0 w-full text-sm">
                <Link href="/signin">Sign in</Link>
              </Button>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="min-w-0">{resolvedStatusIndicator}</div>
            <ThemeToggle size="desktop" />
          </div>
        </div>
      </aside>

      {/* Mobile and tablet top header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line-soft bg-background px-5 sm:px-8 lg:hidden print:hidden">
        <Link href={brandHref} aria-label="Threatory" className="inline-flex items-center">
          <ThreatoryMark className="h-[30px] w-[30px] text-ink" />
        </Link>

        <button
          ref={toggleButtonRef}
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-none text-ink"
        >
          <span className="relative flex h-[16px] w-6 flex-col justify-between" aria-hidden="true">
            <span
              className={cn(
                "block h-[2px] w-full bg-ink transition-transform duration-200",
                mobileMenuOpen && "translate-y-[7px] rotate-45"
              )}
            />
            <span
              className={cn(
                "block h-[2px] w-full bg-ink transition-opacity duration-200",
                mobileMenuOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block h-[2px] bg-ink transition-all duration-200",
                mobileMenuOpen ? "w-full -translate-y-[7px] -rotate-45" : "w-[47%]"
              )}
            />
          </span>
        </button>
      </header>

      {/* Fullscreen mobile menu Sheet (Radix Dialog) */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent
          id="mobile-navigation"
          side="full"
          hideCloseButton
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            sheetCloseButtonRef.current?.focus();
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            toggleButtonRef.current?.focus();
          }}
          className="flex flex-col justify-between overflow-y-auto bg-background px-5 pb-8 sm:px-8"
        >
          <div>
            <div className="flex h-16 items-center justify-between">
              <Link
                href={brandHref}
                onClick={closeMobileMenu}
                aria-label="Threatory"
                className="inline-flex items-center"
              >
                <ThreatoryMark className="h-[30px] w-[30px] text-ink" />
              </Link>

              <SheetClose asChild>
                <button
                  ref={sheetCloseButtonRef}
                  type="button"
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-none text-ink"
                >
                  <span className="relative flex h-[16px] w-6 items-center justify-center" aria-hidden="true">
                    <span className="absolute block h-[2px] w-full rotate-45 bg-ink" />
                    <span className="absolute block h-[2px] w-full -rotate-45 bg-ink" />
                  </span>
                </button>
              </SheetClose>
            </div>

            <div className="thr-menu-rule h-[2px] w-full bg-brand" aria-hidden="true" />

            <SheetTitle className="mt-6 font-jb text-[11.5px] font-normal uppercase tracking-[0.22em] text-lab">
              MENU
            </SheetTitle>

            <nav aria-label="Mobile navigation" className="mt-5">
              <MobileNavList pathname={pathname} onNavigate={closeMobileMenu} />
            </nav>
          </div>

          <div className="hairline-t mt-8 pt-5">
            {user ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-line-strong bg-background font-jb text-sm font-[480] text-ink">
                    {user.email.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-jb text-[12px] leading-4 font-normal text-lab">
                      Signed in
                    </div>
                    <div
                      className="truncate font-jb text-[13.5px] leading-5 font-normal text-ink"
                      title={user.email}
                    >
                      {user.email}
                    </div>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    closeMobileMenu();
                    void signOut();
                  }}
                  className="h-11 min-w-0 w-full rounded-none border-line-strong bg-transparent px-4 font-sg text-[16px] font-[480] text-ink [@media(hover:hover)]:hover:border-ink"
                >
                  Sign out
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                <Button
                  variant="default"
                  size="sm"
                  asChild
                  className="h-11 min-w-0 w-full text-sm"
                >
                  <Link href="/signup" onClick={closeMobileMenu}>
                    <span>Create account</span>
                    <ArrowIcon />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="h-11 min-w-0 w-full text-sm"
                >
                  <Link href="/signin" onClick={closeMobileMenu}>
                    Sign in
                  </Link>
                </Button>
              </div>
            )}

            <div className="mt-4 flex items-center justify-between gap-2">
              <div className="min-w-0">{resolvedStatusIndicator}</div>
              <ThemeToggle size="mobile" />
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Main content area */}
      <div className="relative min-h-screen bg-background lg:pl-[264px] xl:pl-[280px] print:pl-0">
        <div
          className="atmosphere pointer-events-none fixed inset-0 z-0"
          aria-hidden="true"
        />
        <main
          id="main-content"
          className="relative z-10 mx-auto w-full max-w-[1240px] px-5 pt-6 pb-12 sm:px-8 sm:pt-8 lg:px-12 lg:pt-11 xl:px-14 xl:pt-12"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
