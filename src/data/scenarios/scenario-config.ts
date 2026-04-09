export type ScenarioName = "baseline" | "degraded" | "high_latency";

export function getScenario(): ScenarioName {
  const value = import.meta.env.VITE_SCENARIO;
  if (value === "degraded" || value === "high_latency") return value;
  return "baseline";
}
