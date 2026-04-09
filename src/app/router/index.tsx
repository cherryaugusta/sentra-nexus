import { createBrowserRouter } from "react-router-dom";
import { SiteLayout } from "@/app/layout/site-layout";
import { LandingPage } from "@/features/landing/landing-page";
import { AboutPage } from "@/features/about/about-page";
import { PlatformPage } from "@/features/platform/platform-page";
import { SolutionsPage } from "@/features/solutions/solutions-page";
import { TrustPage } from "@/features/trust/trust-page";
import { SecurityPage } from "@/features/security/security-page";
import { ArchitecturePage } from "@/features/architecture/architecture-page";
import { CaseStudyPage } from "@/features/case-study/case-study-page";
import { ContactPage } from "@/features/contact/contact-page";
import { CommandCenterPage } from "@/features/command-center/command-center-page";
import { IntakeTriagePage } from "@/features/intake-triage/intake-triage-page";
import { WorkflowOpsPage } from "@/features/workflow-ops/workflow-ops-page";
import { PolicyDecisionsPage } from "@/features/policy-decisions/policy-decisions-page";
import { IncidentsPage } from "@/features/incidents/incidents-page";
import { EvidenceExplorerPage } from "@/features/evidence-explorer/evidence-explorer-page";
import { AuditTimelinePage } from "@/features/audit-timeline/audit-timeline-page";
import { AnalyticsLabPage } from "@/features/analytics-lab/analytics-lab-page";
import { AIDecisionAssistPage } from "@/features/ai-decision-assist/ai-decision-assist-page";
import { EvaluationCenterPage } from "@/features/evaluation-center/evaluation-center-page";
import { SystemHealthPage } from "@/features/system-health/system-health-page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <SiteLayout>
        <LandingPage />
      </SiteLayout>
    )
  },
  {
    path: "/about",
    element: (
      <SiteLayout>
        <AboutPage />
      </SiteLayout>
    )
  },
  {
    path: "/platform",
    element: (
      <SiteLayout>
        <PlatformPage />
      </SiteLayout>
    )
  },
  {
    path: "/solutions",
    element: (
      <SiteLayout>
        <SolutionsPage />
      </SiteLayout>
    )
  },
  {
    path: "/trust",
    element: (
      <SiteLayout>
        <TrustPage />
      </SiteLayout>
    )
  },
  {
    path: "/security",
    element: (
      <SiteLayout>
        <SecurityPage />
      </SiteLayout>
    )
  },
  {
    path: "/architecture",
    element: (
      <SiteLayout>
        <ArchitecturePage />
      </SiteLayout>
    )
  },
  {
    path: "/case-study",
    element: (
      <SiteLayout>
        <CaseStudyPage />
      </SiteLayout>
    )
  },
  {
    path: "/contact",
    element: (
      <SiteLayout>
        <ContactPage />
      </SiteLayout>
    )
  },
  {
    path: "/demo",
    element: (
      <SiteLayout>
        <CommandCenterPage />
      </SiteLayout>
    )
  },
  {
    path: "/demo/intake-triage",
    element: (
      <SiteLayout>
        <IntakeTriagePage />
      </SiteLayout>
    )
  },
  {
    path: "/demo/workflow-operations",
    element: (
      <SiteLayout>
        <WorkflowOpsPage />
      </SiteLayout>
    )
  },
  {
    path: "/demo/policy-decisions",
    element: (
      <SiteLayout>
        <PolicyDecisionsPage />
      </SiteLayout>
    )
  },
  {
    path: "/demo/incidents",
    element: (
      <SiteLayout>
        <IncidentsPage />
      </SiteLayout>
    )
  },
  {
    path: "/demo/evidence-explorer",
    element: (
      <SiteLayout>
        <EvidenceExplorerPage />
      </SiteLayout>
    )
  },
  {
    path: "/demo/audit-timeline",
    element: (
      <SiteLayout>
        <AuditTimelinePage />
      </SiteLayout>
    )
  },
  {
    path: "/demo/analytics-lab",
    element: (
      <SiteLayout>
        <AnalyticsLabPage />
      </SiteLayout>
    )
  },
  {
    path: "/demo/ai-decision-assist",
    element: (
      <SiteLayout>
        <AIDecisionAssistPage />
      </SiteLayout>
    )
  },
  {
    path: "/demo/evaluation-center",
    element: (
      <SiteLayout>
        <EvaluationCenterPage />
      </SiteLayout>
    )
  },
  {
    path: "/demo/system-health",
    element: (
      <SiteLayout>
        <SystemHealthPage />
      </SiteLayout>
    )
  }
]);
