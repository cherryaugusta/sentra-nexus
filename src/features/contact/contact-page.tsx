import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/ui/page-shell";
import { Panel } from "@/components/ui/panel";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Enter a valid email address."),
  company: z.string().min(2, "Company must be at least 2 characters."),
  message: z.string().min(20, "Message must be at least 20 characters.")
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: ""
    }
  });

  const onSubmit = async (_values: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSubmitted(true);
    form.reset();
  };

  return (
    <PageShell
      eyebrow="Contact"
      title="Request a walkthrough"
      description="Validated, accessible form UX with explicit async and success states."
    >
      <Panel className="max-w-2xl">
        <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
          {(["name", "email", "company"] as const).map((field) => (
            <div key={field} className="space-y-2">
              <label className="block text-sm font-medium capitalize" htmlFor={field}>
                {field}
              </label>
              <input
                id={field}
                className="w-full rounded-xl border border-border bg-slate-950/40 px-4 py-3"
                {...form.register(field)}
              />
              {form.formState.errors[field] ? (
                <p className="text-sm text-danger">{form.formState.errors[field]?.message}</p>
              ) : null}
            </div>
          ))}

          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              className="min-h-40 w-full rounded-xl border border-border bg-slate-950/40 px-4 py-3"
              {...form.register("message")}
            />
            {form.formState.errors.message ? (
              <p className="text-sm text-danger">{form.formState.errors.message.message}</p>
            ) : null}
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Submitting..." : "Submit request"}
            </Button>
            {submitted ? (
              <p className="text-sm text-success">Request submitted successfully.</p>
            ) : null}
          </div>
        </form>
      </Panel>
    </PageShell>
  );
}
