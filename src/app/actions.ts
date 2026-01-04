'use server';

import { generatePersonalizedDietPlan, PersonalizedDietPlanInput, PersonalizedDietPlanOutput } from "@/ai/flows/personalized-indian-diet-plans";

export async function getDietPlanAction(input: PersonalizedDietPlanInput): Promise<PersonalizedDietPlanOutput> {
  try {
    const dietPlan = await generatePersonalizedDietPlan(input);
    return dietPlan;
  } catch (error) {
    console.error("Error generating diet plan:", error);
    throw new Error("Failed to generate a personalized diet plan. Our AI is currently busy, please try again in a few moments.");
  }
}
