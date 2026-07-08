import { z } from "zod";

export const inquirySchema = z.object({
  // -------------------------
  // Step 1 - Personal Information
  // -------------------------
  fullName: z.string().min(2, "Full name is required"),

  country: z.string().min(1, "Please select your country"),

  whatsapp: z.string().min(8, "Please enter a valid WhatsApp number"),

  email: z.string().email("Please enter a valid email address"),

  age: z.string().optional(),

  gender: z.string().optional(),

  // -------------------------
  // Step 2 - Medical Information
  // -------------------------
  treatment: z.string().optional(),
  medicalCondition: z.string().optional(),
  preferredHospital: z.string().optional(),

  previousSurgery: z.string().optional(),

  medications: z.string().optional(),

  additionalNotes: z.string().optional(),

  // -------------------------
  // Step 3 - Upload
  // -------------------------
  reports: z.any().optional(),

  consent: z.literal(true, {
    message: "Please accept the privacy policy to continue.",
  }),
});

export type InquiryFormData = z.infer<typeof inquirySchema>;
