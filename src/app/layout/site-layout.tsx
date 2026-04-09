import type { PropsWithChildren } from "react";
import { TopNav } from "@/components/navigation/top-nav";

export function SiteLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen">
      <TopNav />
      <main className="mx-auto max-w-7xl px-6 py-10">{children}</main>
    </div>
  );
}
