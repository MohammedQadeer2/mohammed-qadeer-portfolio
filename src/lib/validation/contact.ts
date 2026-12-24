import { z } from "zod";

/**
 * Contact form validation schema
 * Enforces reasonable length limits and format requirements
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address")
    .max(255, "Email must not exceed 255 characters"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must not exceed 2000 characters"),
  // Honeypot field - should be empty
  website: z.string().optional(),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

/**
 * Validate contact form data
 * Returns parsed data if valid, or validation errors
 */
export function validateContactForm(data: unknown) {
  return contactFormSchema.safeParse(data);
}
