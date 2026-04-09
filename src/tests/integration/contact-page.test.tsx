import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactPage } from "@/features/contact/contact-page";

describe("ContactPage", () => {
  it("shows validation errors for invalid submission", async () => {
    const user = userEvent.setup();

    render(<ContactPage />);
    await user.click(screen.getByRole("button", { name: /submit request/i }));

    expect(screen.getByText(/name must be at least 2 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
  });

  it("submits successfully with valid input", async () => {
    const user = userEvent.setup();

    render(<ContactPage />);

    await user.type(screen.getByLabelText(/name/i), "Alice");
    await user.type(screen.getByLabelText(/email/i), "alice@example.com");
    await user.type(screen.getByLabelText(/company/i), "Example Corp");
    await user.type(
      screen.getByLabelText(/message/i),
      "I would like a walkthrough of the platform and architecture."
    );

    await user.click(screen.getByRole("button", { name: /submit request/i }));

    expect(await screen.findByText(/request submitted successfully/i)).toBeInTheDocument();
  });
});
