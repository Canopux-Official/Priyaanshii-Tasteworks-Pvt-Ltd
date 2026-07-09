"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(2, "Please tell us your name"),
  email: z
    .string()
    .email("Please enter a valid email")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .min(7, "A contact number helps us reach you")
    .regex(/^[0-9+\-\s()]+$/, "That doesn't look like a phone number")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .min(10, "A few more words help us improve")
    .max(1000, "Please keep it under 1000 characters"),
});

type FormValues = z.infer<typeof schema>;

export function FeedbackForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    console.info("Feedback:", data);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-4 border border-border bg-surface-elevated p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-success-muted">
          <Check className="h-5 w-5 text-success" strokeWidth={2} />
        </span>
        <h3 className="font-display text-h3">Thank you</h3>
        <p className="text-body text-text-secondary">
          Your feedback means a lot to us. We read every message and use it to
          make your next visit even better.
        </p>
        <Button variant="secondary" onClick={() => setSubmitted(false)}>
          Share more feedback
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="feedback-name" error={errors.name?.message}>
          <Input
            id="feedback-name"
            autoComplete="name"
            error={!!errors.name}
            aria-describedby={errors.name ? "feedback-name-error" : undefined}
            {...register("name")}
          />
        </Field>

        <Field
          label="Phone"
          htmlFor="feedback-phone"
          optional
          error={errors.phone?.message}
        >
          <Input
            id="feedback-phone"
            type="tel"
            autoComplete="tel"
            error={!!errors.phone}
            aria-describedby={errors.phone ? "feedback-phone-error" : undefined}
            {...register("phone")}
          />
        </Field>
      </div>

      <Field
        label="Email"
        htmlFor="feedback-email"
        optional
        error={errors.email?.message}
      >
        <Input
          id="feedback-email"
          type="email"
          autoComplete="email"
          error={!!errors.email}
          aria-describedby={errors.email ? "feedback-email-error" : undefined}
          {...register("email")}
        />
      </Field>

      <Field
        label="Your feedback"
        htmlFor="feedback-message"
        error={errors.message?.message}
      >
        <Textarea
          id="feedback-message"
          rows={5}
          placeholder="Tell us about your experience…"
          error={!!errors.message}
          aria-describedby={errors.message ? "feedback-message-error" : undefined}
          {...register("message")}
        />
      </Field>

      <div className="pt-2">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Feedback"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  optional,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <Label htmlFor={htmlFor}>{label}</Label>
        {optional && (
          <span className="text-caption text-text-muted">Optional</span>
        )}
      </div>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="text-small text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
