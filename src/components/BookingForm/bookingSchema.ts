import * as yup from "yup";

export const LEARNING_REASONS = [
  "Career and business",
  "Lesson for kids",
  "Living abroad",
  "Exams and coursework",
  "Culture, travel or hobby",
] as const;

export const bookingSchema = yup.object({
  reason: yup.string().required("Please select a reason for learning"),
  fullName: yup.string().trim().required("Full name is required"),
  email: yup
    .string()
    .trim()
    .email("Enter a valid email address")
    .required("Email is required"),
  phone: yup.string().trim().required("Phone number is required"),
});

export type BookingFormValues = yup.InferType<typeof bookingSchema>;
