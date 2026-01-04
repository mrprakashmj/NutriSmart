import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { BmiInfo, UserData } from "@/lib/types";


export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateBmi(weightKg: number, heightCm: number): BmiInfo {
  const heightM = heightCm / 100;
  const bmi = parseFloat((weightKg / (heightM * heightM)).toFixed(1));
  let category: BmiInfo['category'];

  if (bmi < 18.5) {
    category = "underweight";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    category = "normal";
  } else if (bmi >= 25 && bmi <= 29.9) {
    category = "overweight";
  } else {
    category = "obese";
  }

  return { value: bmi, category };
}

const activityMultipliers: Record<UserData['activityLevel'], number> = {
  sedentary: 1.2,
  lightly_active: 1.375,
  moderately_active: 1.55,
  very_active: 1.725,
  super_active: 1.9,
};

export function calculateDailyCalories(data: UserData): number {
  const { gender, age, weight, height, activityLevel } = data;
  
  let bmr: number;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }
  
  const multiplier = activityMultipliers[activityLevel];
  const dailyCalories = Math.round(bmr * multiplier);
  
  return dailyCalories;
}
