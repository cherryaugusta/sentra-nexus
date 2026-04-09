import { render, screen } from "@testing-library/react";
import { SystemHealthPage } from "@/features/system-health/system-health-page";

describe("SystemHealthPage", () => {
  it("renders degraded mode and latency visibility", () => {
    render(<SystemHealthPage />);

    expect(screen.getByText(/degraded mode simulation available/i)).toBeInTheDocument();
    expect(
      screen.getByText(
        /evidence-source refresh times are elevated, which may delay workflow progression and recommendation freshness/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /mock service status/i, level: 3 })
    ).toBeInTheDocument();
  });
});
