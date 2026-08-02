import { z } from "zod";

export const patientInfoSchema = z.object({
  fullName: z
    .string()
    .min(2, "Enter your full name")
    .max(80, "That name looks too long"),
  email: z.string().min(1, "Enter your email address").email("Enter a valid email address"),
  phone: z
    .string()
    .min(7, "Enter a valid phone number")
    .max(20, "That phone number looks too long")
    .regex(/^[0-9+()\-\s]+$/, "Use numbers and + ( ) - only"),
  notes: z.string().max(300, "Keep notes under 300 characters").optional(),
});

export type PatientInfoValues = z.infer<typeof patientInfoSchema>;

export const contactFormSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().min(1, "Enter your email address").email("Enter a valid email address"),
  phone: z
    .string()
    .min(7, "Enter a valid phone number")
    .regex(/^[0-9+()\-\s]+$/, "Use numbers and + ( ) - only"),
  message: z.string().min(10, "Tell us a little more (10+ characters)"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
