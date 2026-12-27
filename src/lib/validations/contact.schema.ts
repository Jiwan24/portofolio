import { z } from "zod";
import type { ContactField } from "@/types/contact";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name with at least 2 characters.")
    .max(80, "Keep your name under 80 characters."),
  email: z
    .string()
    .trim()
    .max(254, "Keep your email under 254 characters.")
    .pipe(z.email("Enter a valid email address, such as name@company.com.")),
  subject: z
    .string()
    .trim()
    .min(3, "Enter a subject with at least 3 characters.")
    .max(120, "Keep the subject under 120 characters."),
  message: z
    .string()
    .trim()
    .min(20, "Write a message with at least 20 characters.")
    .max(3000, "Keep your message under 3,000 characters."),
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

const CONTACT_FIELDS: ContactField[] = [
  "name",
  "email",
  "subject",
  "message",
];

export function formatFieldErrors(
  error: z.ZodError<ContactInput>,
): Partial<Record<ContactField, string>> {
  const fieldErrors: Partial<Record<ContactField, string>> = {};

  for (const issue of error.issues) {
    const field = issue.path[0];
    if (
      typeof field === "string" &&
      CONTACT_FIELDS.includes(field as ContactField) &&
      !fieldErrors[field as ContactField]
    ) {
      fieldErrors[field as ContactField] = issue.message;
    }
  }

  return fieldErrors;
}
