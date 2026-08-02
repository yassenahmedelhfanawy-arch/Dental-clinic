"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { contactFormSchema, ContactFormValues } from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/hooks/useToast";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactFormSchema) });

  async function onSubmit(values: ContactFormValues) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (json.success) {
        setSubmitted(true);
        toast({ title: "Message sent", description: "We'll get back to you within a day.", variant: "success" });
        reset();
      } else {
        toast({ title: "Couldn't send message", description: json.error?.message, variant: "error" });
      }
    } catch {
      toast({ title: "Something went wrong", description: "Please try again.", variant: "error" });
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-clinic-light bg-clinic-light/30 p-10 text-center">
        <CheckCircle2 className="h-8 w-8 text-clinic" />
        <p className="font-display text-lg font-semibold text-ink">Message sent</p>
        <p className="font-body text-sm text-ink-soft">
          Thanks for reaching out — our team will follow up within a business day.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div>
        <label htmlFor="c-fullName" className="mb-1.5 block font-body text-sm font-medium text-ink">
          Full name
        </label>
        <input
          id="c-fullName"
          {...register("fullName")}
          placeholder="Jane Doe"
          className="w-full rounded-xl border border-ink/10 px-4 py-2.5 font-body text-sm text-ink outline-none focus:border-clinic"
        />
        {errors.fullName && <p className="mt-1 font-body text-xs text-clay">{errors.fullName.message}</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-email" className="mb-1.5 block font-body text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="c-email"
            type="email"
            {...register("email")}
            placeholder="jane@example.com"
            className="w-full rounded-xl border border-ink/10 px-4 py-2.5 font-body text-sm text-ink outline-none focus:border-clinic"
          />
          {errors.email && <p className="mt-1 font-body text-xs text-clay">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="c-phone" className="mb-1.5 block font-body text-sm font-medium text-ink">
            Phone
          </label>
          <input
            id="c-phone"
            type="tel"
            {...register("phone")}
            placeholder="+20 100 123 4567"
            className="w-full rounded-xl border border-ink/10 px-4 py-2.5 font-body text-sm text-ink outline-none focus:border-clinic"
          />
          {errors.phone && <p className="mt-1 font-body text-xs text-clay">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="c-message" className="mb-1.5 block font-body text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="c-message"
          {...register("message")}
          rows={4}
          placeholder="How can we help?"
          className="w-full resize-none rounded-xl border border-ink/10 px-4 py-2.5 font-body text-sm text-ink outline-none focus:border-clinic"
        />
        {errors.message && <p className="mt-1 font-body text-xs text-clay">{errors.message.message}</p>}
      </div>

      <Button type="submit" size="lg" loading={isSubmitting} className="mt-2">
        Send Message
      </Button>
    </form>
  );
}
