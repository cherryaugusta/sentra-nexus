import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";
import { seededCases } from "@/data/seed/cases";
import { seededEvidence } from "@/data/seed/evidence";

const evidenceRows = seededEvidence.map((item) => {
  const linkedCase = seededCases.find((caseItem) => caseItem.id === item.caseId);

  return {
    ...item,
    caseReference: linkedCase?.reference ?? "Unknown case",
    recommendationRelationship:
      item.status === "available"
        ? "Supports controlled review path"
        : "Blocks approval recommendation until refreshed"
  };
});

export function EvidenceExplorerPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Evidence Explorer"
      description="Checklist, provenance, source status, missing evidence flags, and relationships to cases and recommendations."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Evidence checklist</h3>
            <p className="text-sm text-muted">Traceability across case review and AI assistance</p>
          </div>

          <div className="space-y-4">
            {evidenceRows.map((item) => (
              <div key={item.id} className="rounded-2xl border border-border bg-slate-950/30 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h4 className="text-base font-semibold">{item.name}</h4>
                    <p className="text-sm text-muted">Case: {item.caseReference}</p>
                  </div>

                  <div className="text-right text-sm text-muted">
                    <p>Status: {item.status}</p>
                    <p>Source: {item.source}</p>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-border bg-panel/60 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">Provenance</p>
                    <p className="mt-2 text-sm">{item.provenance}</p>
                  </div>

                  <div className="rounded-xl border border-border bg-panel/60 p-3">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted">
                      Recommendation relationship
                    </p>
                    <p className="mt-2 text-sm">{item.recommendationRelationship}</p>
                  </div>
                </div>

                {item.status !== "available" ? (
                  <p className="mt-3 text-sm text-danger">
                    Missing evidence flag: this item currently prevents a clean approval path.
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Source status summary</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>Document evidence can support approval when current and verified.</li>
              <li>Attestation evidence blocks decision flow when still pending.</li>
              <li>System evidence becomes unsafe for approval when stale.</li>
            </ul>
          </Panel>

          <Panel className="space-y-3">
            <h3 className="text-lg font-semibold">Auditability notes</h3>
            <p className="text-sm text-muted">
              Every evidence item is shown with provenance, linked case context, and its effect on
              recommendation validity so reviewers can explain why a decision path is allowed or
              blocked.
            </p>
          </Panel>
        </div>
      </div>
    </PageShell>
  );
}
