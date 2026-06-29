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
  phone: z
    .string()
    .min(7, "A contact number helps us confirm")
    .regex(/^[0-9+\-\s()]+$/, "That doesn't look like a phone number"),
  email: z
    .string()
    .email("Please enter a valid email")
    .optional()
    .or(z.literal("")),
  date: z.string().min(1, "Choose a date"),
  time: z.string().min(1, "Choose a time"),
  guests: z.string().min(1, "How many are joining?"),
  occasion: z.string().optional(),
  notes: z.string().max(500, "Please keep it under 500 characters").optional(),
});

type FormValues = z.infer<typeof schema>;

const guestOptions = ["1 – 2", "3 – 4", "5 – 6", "7 – 9", "10+"];
const occasionOptions = [
  "Just dinner",
  "Birthday",
  "Anniversary",
  "Family gathering",
  "Business lunch",
  "Other",
];

export function ReservationForm() {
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
      phone: "",
      email: "",
      date: "",
      time: "",
      guests: "",
      occasion: "",
      notes: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    // No backend yet — simulate a request so the UX is complete.
    await new Promise((r) => setTimeout(r, 700));
    console.info("Reservation request:", data);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-4 border border-border bg-surface-elevated p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-success-muted">
          <Check className="h-5 w-5 text-success" strokeWidth={2} />
        </span>
        <h3 className="font-display text-h3">Request received</h3>
        <p className="text-body text-text-secondary">
          Thank you — we&apos;ve noted your request and will call shortly to
          confirm your table. We look forward to hosting you.
        </p>
        <Button variant="secondary" onClick={() => setSubmitted(false)}>
          Make another request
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
      </div>

      <Field
        label="Email"
        htmlFor="email"
        optional
        error={errors.email?.message}
      >
        <Input
          id="email"
          type="email"
          autoComplete="email"
          error={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
      </Field>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <Field label="Date" htmlFor="date" error={errors.date?.message}>
          <Input
            id="date"
            type="date"
            error={!!errors.date}
            aria-describedby={errors.date ? "date-error" : undefined}
            {...register("date")}
          />
        </Field>

        <Field label="Time" htmlFor="time" error={errors.time?.message}>
          <Input
            id="time"
            type="time"
            error={!!errors.time}
            aria-describedby={errors.time ? "time-error" : undefined}
            {...register("time")}
          />
        </Field>

        <Field label="Guests" htmlFor="guests" error={errors.guests?.message}>
          <Controller
            control={control}
            name="guests"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="guests" error={!!errors.guests}>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {guestOptions.map((opt) => (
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

      <Field label="Occasion" htmlFor="occasion" optional>
        <Controller
          control={control}
          name="occasion"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="occasion">
                <SelectValue placeholder="Tell us if there's something to celebrate" />
              </SelectTrigger>
              <SelectContent>
                {occasionOptions.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </Field>

      <Field
        label="Anything else"
        htmlFor="notes"
        optional
        error={errors.notes?.message}
      >
        <Textarea
          id="notes"
          rows={3}
          placeholder="Seating preferences, dietary notes, high chairs…"
          error={!!errors.notes}
          {...register("notes")}
        />
      </Field>

      <div className="pt-2">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Request Reservation"}
        </Button>
        <p className="mt-4 text-small text-text-muted">
          We&apos;ll call to confirm. No payment is taken online.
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
