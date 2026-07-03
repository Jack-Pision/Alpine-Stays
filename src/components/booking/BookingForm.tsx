"use client";

import { useForm } from "react-hook-form";
import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";

const bookingSchema = z.object({
  guestName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
  phone: z.string().min(6, "Please enter a valid phone number"),
  specialRequest: z.string().optional(),
  termsAccepted: z.boolean().refine((val) => val === true, {
    message: "You must accept the booking terms",
  }),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  onSubmit: (data: BookingFormData) => void;
}

export function BookingForm({ onSubmit }: BookingFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      guestName: "",
      email: "",
      phone: "",
      specialRequest: "",
      termsAccepted: false,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label htmlFor="guestName" className="block text-sm font-medium text-text-main mb-1.5">
          Full name
        </label>
        <Input
          id="guestName"
          placeholder="Your full name"
          {...register("guestName", { required: "Name is required" })}
        />
        {errors.guestName && (
          <p className="text-sm text-error mt-1">{errors.guestName.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-text-main mb-1.5">
          Email
        </label>
        <Input
          id="email"
          type="email"
          placeholder="your@email.com"
          {...register("email", { required: "Email is required" })}
        />
        {errors.email && (
          <p className="text-sm text-error mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-text-main mb-1.5">
          Phone
        </label>
        <Input
          id="phone"
          type="tel"
          placeholder="+1 234 567 890"
          {...register("phone", { required: "Phone is required" })}
        />
        {errors.phone && (
          <p className="text-sm text-error mt-1">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="specialRequest" className="block text-sm font-medium text-text-main mb-1.5">
          Special request <span className="text-text-soft">(optional)</span>
        </label>
        <textarea
          id="specialRequest"
          rows={3}
          className="flex w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text-main placeholder:text-text-soft focus:outline-none focus:border-primary/40 transition-colors resize-none"
          placeholder="Any special requests or requirements..."
          {...register("specialRequest")}
        />
      </div>

      <Checkbox
        label="I agree to the booking terms and understand this is a demo reservation."
        {...register("termsAccepted", { required: "You must accept the terms" })}
      />
      {errors.termsAccepted && (
        <p className="text-sm text-error">{errors.termsAccepted.message}</p>
      )}

      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        Confirm Reservation
      </Button>
    </form>
  );
}
