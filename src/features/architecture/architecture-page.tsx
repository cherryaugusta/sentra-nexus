import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

export function ArchitecturePage() {
  return (
    <PageShell
      eyebrow="Architecture"
      title="Feature-first, domain-driven frontend architecture"
      description="Clear boundaries between presentation, domain logic, services, AI, telemetry, and state."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Panel>Feature modules</Panel>
        <Panel>Domain and policies</Panel>
        <Panel>Typed service boundaries</Panel>
        <Panel>State and telemetry</Panel>
      </div>
    </PageShell>
  );
}
