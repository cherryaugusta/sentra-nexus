const allowedProjectCommits = [
  "Initialise Sentra Nexus with React, TypeScript, and Vite",
  "Configure advanced tooling, Tailwind, quality gates, and CI",
  "Set up design system, layouts, and reusable UI foundations",
  "Define domain entities, value objects, policies, rules, and events",
  "Add typed services, scenario data, state stores, and telemetry",
  "Build public product surfaces and employer-facing narrative",
  "Implement command center, intake, and workflow operations",
  "Implement policy decisions, incidents, evidence explorer, and audit timeline",
  "Implement analytics lab and system health surfaces",
  "Add AI decision-assist workspace and evaluation center",
  "Add unit, integration, contract, and end-to-end tests",
  "Complete docs, screenshots, and employer-facing presentation"
];

module.exports = {
  extends: ["@commitlint/config-conventional"],
  ignores: [(message) => allowedProjectCommits.includes(message.trim())]
};
