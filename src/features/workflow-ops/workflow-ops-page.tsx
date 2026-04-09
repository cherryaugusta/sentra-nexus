import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";
import { seededCases } from "@/data/seed/cases";

const kanbanColumns = [
  {
    title: "In review",
    items: seededCases.filter((item) => item.status === "in_review")
  },
  {
    title: "Pending evidence",
    items: seededCases.filter((item) => item.status === "pending_evidence")
  },
  {
    title: "Escalation watch",
    items: seededCases.filter(
      (item) => item.priority === "critical" || item.missingEvidenceCount > 0
    )
  }
];

export function WorkflowOpsPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Workflow Operations"
      description="Kanban, table view, filters, search, saved views, due-date heat, blocked reasons, and retry states."
    >
      <div className="grid gap-6">
        <Panel className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-semibold">Filters and saved views</h3>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="rounded-full border border-border px-3 py-1 text-muted">
                Search: high-risk
              </span>
              <span className="rounded-full border border-border px-3 py-1 text-muted">
                Saved view: Approval ageing
              </span>
              <span className="rounded-full border border-border px-3 py-1 text-muted">
                Due date heat: enabled
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-3">
              <thead>
                <tr className="text-left text-sm text-muted">
                  <th className="pb-2 pr-4">Reference</th>
                  <th className="pb-2 pr-4">Status</th>
                  <th className="pb-2 pr-4">Priority</th>
                  <th className="pb-2 pr-4">Due heat</th>
                  <th className="pb-2 pr-4">Blocked reason</th>
                  <th className="pb-2 pr-4">Retry state</th>
                </tr>
              </thead>
              <tbody>
                {seededCases.map((caseItem) => (
                  <tr key={caseItem.id} className="rounded-2xl bg-panel/60 text-sm">
                    <td className="rounded-l-2xl border-y border-l border-border px-4 py-3">
                      <div className="font-medium">{caseItem.reference}</div>
                      <div className="text-muted">{caseItem.title}</div>
                    </td>
                    <td className="border-y border-border px-4 py-3">{caseItem.status}</td>
                    <td className="border-y border-border px-4 py-3 capitalize">
                      {caseItem.priority}
                    </td>
                    <td className="border-y border-border px-4 py-3">
                      {caseItem.priority === "critical" ? "Hot" : "Elevated"}
                    </td>
                    <td className="border-y border-border px-4 py-3">
                      {caseItem.missingEvidenceCount > 0
                        ? "Required evidence missing or stale"
                        : "No active block"}
                    </td>
                    <td className="rounded-r-2xl border-y border-r border-border px-4 py-3">
                      {caseItem.missingEvidenceCount > 0
                        ? "Retry after evidence refresh"
                        : "Stable"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <div className="grid gap-6 xl:grid-cols-3">
          {kanbanColumns.map((column) => (
            <Panel key={column.title} className="space-y-4">
              <h3 className="text-lg font-semibold">{column.title}</h3>
              <div className="space-y-3">
                {column.items.map((item) => (
                  <div
                    key={`${column.title}-${item.id}`}
                    className="rounded-xl border border-border bg-slate-950/30 p-4"
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-accent">
                      {item.reference}
                    </p>
                    <p className="mt-2 font-medium">{item.title}</p>
                    <p className="mt-2 text-sm text-muted">
                      Priority: {item.priority} · Missing evidence: {item.missingEvidenceCount}
                    </p>
                  </div>
                ))}
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
