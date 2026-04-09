import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

const unsafeExamples = [
  "Approval recommendation attempted with stale system evidence",
  "Confidence remained moderate despite unresolved evidence gap",
  "Policy exception path required escalation rather than direct approval"
];

const confusionMatrixNotes = [
  "False positives are treated as high-risk because they may suggest unsafe approvals.",
  "False negatives are reviewed for missed efficiency opportunities but carry lower control risk.",
  "Reviewer agreement is used to calibrate recommendation usefulness, not to remove human judgment."
];

export function EvaluationCenterPage() {
  return (
    <PageShell
      eyebrow="Demo"
      title="Evaluation Center"
      description="Quality score, reviewer agreement, unsafe cases, calibration summary, and evaluation notes."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Panel className="space-y-2">
          <p className="text-sm text-muted">Recommendation quality score</p>
          <p className="text-3xl font-semibold">0.82</p>
          <p className="text-sm text-muted">
            Composite score across policy alignment and reviewer usefulness
          </p>
        </Panel>

        <Panel className="space-y-2">
          <p className="text-sm text-muted">Reviewer agreement</p>
          <p className="text-3xl font-semibold">87%</p>
          <p className="text-sm text-muted">
            Agreement between recommendation framing and reviewer action
          </p>
        </Panel>

        <Panel className="space-y-2">
          <p className="text-sm text-muted">False positives</p>
          <p className="text-3xl font-semibold">3</p>
          <p className="text-sm text-muted">Unsafe or overly optimistic recommendation instances</p>
        </Panel>

        <Panel className="space-y-2">
          <p className="text-sm text-muted">False negatives</p>
          <p className="text-3xl font-semibold">2</p>
          <p className="text-sm text-muted">
            Conservative recommendations that may have delayed resolution
          </p>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel className="space-y-4">
          <h3 className="text-lg font-semibold">Unsafe case examples</h3>
          <ul className="space-y-3 text-sm text-muted">
            {unsafeExamples.map((example) => (
              <li key={example}>{example}</li>
            ))}
          </ul>
        </Panel>

        <Panel className="space-y-4">
          <h3 className="text-lg font-semibold">Calibration summary</h3>
          <p className="text-sm text-muted">
            Current calibration remains strongest when evidence completeness is high and weakest
            when stale-source conditions introduce uncertainty into recommendation framing.
          </p>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel className="space-y-4">
          <h3 className="text-lg font-semibold">Evaluation notes</h3>
          <p className="text-sm text-muted">
            Evaluation is treated as a visible product concern. Reviewers should be able to inspect
            whether recommendation quality is improving, where it fails, and how policy constraints
            shape acceptable model behavior.
          </p>
        </Panel>

        <Panel className="space-y-4">
          <h3 className="text-lg font-semibold">Error analysis notes</h3>
          <ul className="space-y-3 text-sm text-muted">
            {confusionMatrixNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </Panel>
      </div>
    </PageShell>
  );
}
