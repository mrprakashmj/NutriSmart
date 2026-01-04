'use server';

/**
 * @fileOverview A personalized Indian diet plan generator for PCOD, PCOS, and Thyroid conditions.
 *
 * - generatePersonalizedDietPlan - A function that generates a personalized diet plan.
 * - PersonalizedDietPlanInput - The input type for the generatePersonalizedDietPlan function.
 * - PersonalizedDietPlanOutput - The return type for the generatePersonalizedDietPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedDietPlanInputSchema = z.object({
  condition: z.enum(['PCOD', 'PCOS', 'Thyroid']).describe('The health condition of the user.'),
  bmiCategory: z.enum(['underweight', 'normal', 'overweight', 'obese']).describe('The BMI category of the user.'),
  dailyCalorieRequirement: z.number().describe('The daily calorie requirement of the user.'),
});
export type PersonalizedDietPlanInput = z.infer<typeof PersonalizedDietPlanInputSchema>;

const PersonalizedDietPlanOutputSchema = z.object({
  dietPlan: z.string().describe('A personalized Indian diet plan based on the user input.'),
  foodsToAvoid: z.string().describe('A list of foods to avoid or limit based on the selected condition.'),
});
export type PersonalizedDietPlanOutput = z.infer<typeof PersonalizedDietPlanOutputSchema>;

export async function generatePersonalizedDietPlan(input: PersonalizedDietPlanInput): Promise<PersonalizedDietPlanOutput> {
  return personalizedDietPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedDietPlanPrompt',
  input: {schema: PersonalizedDietPlanInputSchema},
  output: {schema: PersonalizedDietPlanOutputSchema},
  prompt: `You are an expert nutritionist specializing in creating personalized Indian diet plans for people with PCOD, PCOS, and Thyroid. Considering the user's condition, BMI category, and daily calorie requirement, create a diet plan with Indian food items for breakfast, lunch, dinner, and snacks.

Also, provide a list of foods to avoid or limit for the specified condition.

Condition: {{{condition}}}
BMI Category: {{{bmiCategory}}}
Daily Calorie Requirement: {{{dailyCalorieRequirement}}}

Diet Plan:
Foods to Avoid: `,
});

const personalizedDietPlanFlow = ai.defineFlow(
  {
    name: 'personalizedDietPlanFlow',
    inputSchema: PersonalizedDietPlanInputSchema,
    outputSchema: PersonalizedDietPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
