import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils/cn";

type Props = {
  kind: "success" | "warning" | "danger";
  title: string;
  description: string;
};

const iconMap = {
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: ShieldAlert
};

export function StatusBanner({ kind, title, description }: Props) {
  const Icon = iconMap[kind];

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-2xl border p-4",
        kind === "success" && "border-success/40 bg-success/10",
        kind === "warning" && "border-warning/40 bg-warning/10",
        kind === "danger" && "border-danger/40 bg-danger/10"
      )}
    >
      <Icon className="mt-0.5 h-5 w-5" />
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted">{description}</p>
      </div>
    </div>
  );
}
