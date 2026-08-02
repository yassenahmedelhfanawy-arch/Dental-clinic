"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { patientInfoSchema, PatientInfoValues } from "@/lib/validation";
import { PatientInfoInput } from "@/types";

export function PatientInfoStep({
  formId,
  defaultValues,
  onValidSubmit,
}: {
  formId: string;
  defaultValues?: Partial<PatientInfoInput>;
  onValidSubmit: (values: PatientInfoValues) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PatientInfoValues>({
    resolver: zodResolver(patientInfoSchema),
    defaultValues: {
      fullName: defaultValues?.fullName ?? "",
      email: defaultValues?.email ?? "",
      phone: defaultValues?.phone ?? "",
      notes: defaultValues?.notes ?? "",
    },
  });

  return (
    <div>
      <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
        Your information
      </h2>
      <p className="mt-1 font-body text-sm text-ink-soft">
        We&apos;ll use these details to confirm your appointment.
      </p>

      <form
        id={formId}
        onSubmit={handleSubmit(onValidSubmit)}
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
        noValidate
      >
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="mb-1.5 block font-body text-sm font-medium text-ink">
            Full name
          </label>
          <input
            id="fullName"
            {...register("fullName")}
            placeholder="Jane Doe"
            className="w-full rounded-xl border border-ink/10 px-4 py-2.5 font-body text-sm text-ink outline-none focus:border-clinic"
            aria-invalid={!!errors.fullName}
          />
          {errors.fullName && (
            <p className="mt-1 font-body text-xs text-clay">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block font-body text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            placeholder="jane@example.com"
            className="w-full rounded-xl border border-ink/10 px-4 py-2.5 font-body text-sm text-ink outline-none focus:border-clinic"
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="mt-1 font-body text-xs text-clay">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block font-body text-sm font-medium text-ink">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            placeholder="+20 100 123 4567"
            className="w-full rounded-xl border border-ink/10 px-4 py-2.5 font-body text-sm text-ink outline-none focus:border-clinic"
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <p className="mt-1 font-body text-xs text-clay">{errors.phone.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="notes" className="mb-1.5 block font-body text-sm font-medium text-ink">
            Notes <span className="text-ink-soft">(optional)</span>
          </label>
          <textarea
            id="notes"
            {...register("notes")}
            rows={3}
            placeholder="Anything you'd like the doctor to know beforehand"
            className="w-full resize-none rounded-xl border border-ink/10 px-4 py-2.5 font-body text-sm text-ink outline-none focus:border-clinic"
          />
          {errors.notes && (
            <p className="mt-1 font-body text-xs text-clay">{errors.notes.message}</p>
          )}
        </div>
      </form>
    </div>
  );
}
