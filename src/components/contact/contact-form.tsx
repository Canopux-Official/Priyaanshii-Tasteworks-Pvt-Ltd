"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const schema = z.object({
  name: z.string().min(2, "Please tell us your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z
    .string()
    .min(7, "A contact number helps us reach you")
    .regex(/^[0-9+\-\s()]+$/, "That doesn't look like a phone number")
    .optional()
    .or(z.literal("")),
  topic: z.string().min(1, "Select a topic"),
  message: z
    .string()
    .min(10, "A few more words help us help you")
    .max(1000, "Please keep it under 1000 characters"),
});

type FormValues = z.infer<typeof schema>;

const topics = [
  "General Enquiry",
  "Catering & Events",
  "Table Reservation",
  "Feedback",
  "Careers",
  "Press & Partnerships",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      topic: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    console.info("Contact message:", data);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-4 border border-border bg-surface-elevated p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-success-muted">
          <Check className="h-5 w-5 text-success" strokeWidth={2} />
        </span>
        <h2 className="font-display text-h3">Message sent</h2>
        <p className="text-body text-text-secondary">
          Thank you for reaching out. A member of our team will respond within one
          business day.
        </p>
        <Button variant="secondary" onClick={() => setSubmitted(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" error={errors.name?.message}>
          <Input
            id="name"
            autoComplete="name"
            error={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            error={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Phone" htmlFor="phone" optional error={errors.phone?.message}>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            error={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
        </Field>

        <Field label="Topic" htmlFor="topic" error={errors.topic?.message}>
          <Controller
            control={control}
            name="topic"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="topic" error={!!errors.topic}>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {topics.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
      </div>

      <Field
        label="Message"
        htmlFor="message"
        error={errors.message?.message}
      >
        <Textarea
          id="message"
          rows={5}
          placeholder="How can we help?"
          error={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
      </Field>

      <div className="pt-2">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send Message"}
        </Button>
        <p className="mt-4 text-small text-text-muted">
          We respond within one business day.
        </p>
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
