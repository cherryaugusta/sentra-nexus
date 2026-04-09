import type { PropsWithChildren } from "react";
import { SectionHeading } from "@/components/ui/section-heading";

type Props = PropsWithChildren<{
  eyebrow?: string;
  title: string;
  description?: string;
}>;

export function PageShell({ eyebrow, title, description, children }: Props) {
  return (
    <div className="space-y-8">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      {children}
    </div>
  );
}
