import { z } from "zod";

export const activityLevels = [
  { value: "sedentary", label: "Sedentary (little or no exercise)" },
  { value: "lightly_active", label: "Lightly active (light exercise 1-3 days/week)" },
  { value: "moderately_active", label: "Moderately active (moderate exercise 3-5 days/week)" },
  { value: "very_active", label: "Very active (hard exercise 6-7 days a week)" },
  { value: "super_active", label: "Super active (very hard exercise & a physical job)" },
] as const;

export const activityLevelValues = ["sedentary", "lightly_active", "moderately_active", "very_active", "super_active"] as const;

export const healthConditions = ["PCOD", "PCOS", "Thyroid"] as const;

export const UserDataSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  age: z.coerce.number().int().min(1, "Age must be a positive number.").max(120, "Age seems a bit high."),
  gender: z.enum(["male", "female"], { required_error: "Please select a gender." }),
  height: z.coerce.number().min(50, "Height must be at least 50 cm.").max(300, "Height seems a bit high."),
  weight: z.coerce.number().min(10, "Weight must be at least 10 kg.").max(500, "Weight seems a bit high."),
  condition: z.enum(healthConditions, { required_error: "Please select a health condition." }),
  activityLevel: z.enum(activityLevelValues, { required_error: "Please select your activity level." }),
});

export const LoginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

export const SignUpSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});


export type UserData = z.infer<typeof UserDataSchema>;
export type LoginData = z.infer<typeof LoginSchema>;
export type SignUpData = z.infer<typeof SignUpSchema>;


export type BmiCategory = "underweight" | "normal" | "overweight" | "obese";

export type BmiInfo = {
  value: number;
  category: BmiCategory;
};

export type DietPlan = {
  dietPlan: string;
  foodsToAvoid: string;
};
