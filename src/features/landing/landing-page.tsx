import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";
import { APP_TAGLINE } from "@/lib/constants/app";

export function LandingPage() {
  return (
    <PageShell
      eyebrow="Frontend-first control plane"
      title="Sentra Nexus"
      description={APP_TAGLINE}
    >
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Panel className="space-y-6">
          <h3 className="text-4xl font-semibold tracking-tight">
            Operational intelligence for regulated, AI-assisted workflows
          </h3>
          <p className="max-w-2xl text-muted">
            A serious internal product simulation for onboarding reviews, policy exceptions,
            incident response, evidence traceability, and explainable decision support.
          </p>
          <div className="flex flex-wrap gap-3">
            <NavLink to="/demo">
              <Button>Enter Control Plane</Button>
            </NavLink>
            <NavLink to="/architecture">
              <Button variant="secondary">Explore Architecture</Button>
            </NavLink>
          </div>
        </Panel>

        <Panel className="space-y-4">
          <h4 className="text-lg font-semibold">What this platform demonstrates</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>Modular React and TypeScript architecture</li>
            <li>Policy-aware workflow design</li>
            <li>Explainable AI decision support</li>
            <li>Auditability and evidence traceability</li>
            <li>Degraded-mode and operational UX</li>
          </ul>
        </Panel>
      </div>
    </PageShell>
  );
}
