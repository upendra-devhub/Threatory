import type { ReactNode } from "react";

export default function SignInLayout({ children }: { children: ReactNode }) {
  return (
    <div data-theme="dark" className="min-h-screen bg-background">
      {children}
    </div>
  );
}
