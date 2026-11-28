import { z } from "zod";

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const ALLOWED_TYPES = ["application/pdf"];

export const applicationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Name kam se kam 3 characters ka ho")
    .max(100, "Name bahut lamba hai")
    .regex(/^[a-zA-Z\s.]+$/, "Name me sirf letters allowed hain"),

  email: z.string().trim().email("Valid email daalo"),

  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Valid 10 digit Indian mobile number daalo"),

  experience: z
    .string()
    .min(1, "Experience daalo")
    .refine((v) => !isNaN(Number(v)) && Number(v) >= 0 && Number(v) <= 50, {
      message: "Experience 0 se 50 ke beech ho",
    }),

  noticePeriod: z.string().min(1, "Notice period select karo"),

  resume: z
    .any()
    .refine((files) => files && files.length > 0, "Resume upload karna zaroori hai")
    .refine(
      (files) => !files?.[0] || ALLOWED_TYPES.includes(files[0].type),
      "Sirf PDF file allowed hai"
    )
    .refine(
      (files) => !files?.[0] || files[0].size <= MAX_FILE_SIZE,
      "File 2MB se chhoti honi chahiye"
    ),

  coverLetter: z.string().max(1000, "Max 1000 characters").optional(),

  terms: z.boolean().refine((v) => v === true, "Terms accept karna zaroori hai"),
});

export const NOTICE_PERIODS = ["Immediate", "15 days", "30 days", "60 days", "90 days"];