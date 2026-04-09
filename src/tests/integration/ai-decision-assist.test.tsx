import { render, screen } from "@testing-library/react";
import { AIDecisionAssistPage } from "@/features/ai-decision-assist/ai-decision-assist-page";

describe("AIDecisionAssistPage", () => {
  it("renders blocked recommendation and human approval messaging", () => {
    render(<AIDecisionAssistPage />);

    expect(screen.getByText(/recommendation requires human approval/i)).toBeInTheDocument();
    expect(screen.getByText(/approval blocked pending evidence completion/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /blocked state/i, level: 3 })).toBeInTheDocument();
  });
});
