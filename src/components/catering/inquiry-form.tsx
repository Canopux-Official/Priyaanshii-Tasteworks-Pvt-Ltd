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
    .regex(/^[0-9+\-\s()]+$/, "That doesn't look like a phone number"),
  eventType: z.string().min(1, "Select an event type"),
  eventDate: z.string().min(1, "Choose a date"),
  guests: z.string().min(1, "An estimate helps us plan"),
  venue: z.string().optional(),
  message: z.string().max(800, "Please keep it under 800 characters").optional(),
});

type FormValues = z.infer<typeof schema>;

const eventTypes = [
  "Wedding",
  "Reception",
  "Engagement Ceremony",
  "Birthday Celebration",
  "Corporate Event",
  "Social Gathering",
  "Outdoor Catering",
  "Private Function",
  "Other",
];

const guestRanges = [
  "Under 50",
  "50 – 150",
  "150 – 300",
  "300 – 600",
  "600 – 1000",
  "1000+",
];

export function InquiryForm() {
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
      eventType: "",
      eventDate: "",
      guests: "",
      venue: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    console.info("Event inquiry:", data);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-4 border border-border bg-surface-elevated p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-success-muted">
          <Check className="h-5 w-5 text-success" strokeWidth={2} />
        </span>
        <h3 className="font-display text-h3">Inquiry received</h3>
        <p className="text-body text-text-secondary">
          Thank you — our events team will be in touch within one business day to
          begin shaping your occasion. We look forward to it.
        </p>
        <Button variant="secondary" onClick={() => setSubmitted(false)}>
          Submit another inquiry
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
        <Field label="Phone" htmlFor="phone" error={errors.phone?.message}>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            error={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
        </Field>

        <Field
          label="Event type"
          htmlFor="eventType"
          error={errors.eventType?.message}
        >
          <Controller
            control={control}
            name="eventType"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="eventType" error={!!errors.eventType}>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {eventTypes.map((opt) => (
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

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field
          label="Event date"
          htmlFor="eventDate"
          error={errors.eventDate?.message}
        >
          <Input
            id="eventDate"
            type="date"
            error={!!errors.eventDate}
            aria-describedby={errors.eventDate ? "eventDate-error" : undefined}
            {...register("eventDate")}
          />
        </Field>

        <Field
          label="Estimated guests"
          htmlFor="guests"
          error={errors.guests?.message}
        >
          <Controller
            control={control}
            name="guests"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="guests" error={!!errors.guests}>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {guestRanges.map((opt) => (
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

      <Field label="Venue" htmlFor="venue" optional>
        <Input
          id="venue"
          placeholder="Known venue or location, if decided"
          {...register("venue")}
        />
      </Field>

      <Field
        label="Tell us about your event"
        htmlFor="message"
        optional
        error={errors.message?.message}
      >
        <Textarea
          id="message"
          rows={4}
          placeholder="The vision, the must-haves, anything on your mind…"
          error={!!errors.message}
          {...register("message")}
        />
      </Field>

      <div className="pt-2">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Submit Inquiry"}
        </Button>
        <p className="mt-4 text-small text-text-muted">
          We respond within one business day. No obligation.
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
