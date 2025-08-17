'use server';
/**
 * @fileOverview A Genkit flow for generating a dynamic, AI-powered care plan.
 *
 * - generateCarePlan - A function that generates a personalized care plan based on member data.
 * - GenerateCarePlanInput - The input type for the generateCarePlan function.
 * - GenerateCarePlanOutput - The return type for the generateCarePlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateCarePlanInputSchema = z.object({
  memberPersona: z.string().describe('The persona of the member.'),
  healthData: z.string().describe('The relevant health data for the member.'),
  goals: z.string().describe('The primary health goals of the member.'),
});
export type GenerateCarePlanInput = z.infer<typeof GenerateCarePlanInputSchema>;

const CarePlanTaskSchema = z.object({
  id: z.string().describe('A unique identifier for the task.'),
  description: z.string().describe('A description of the actionable task.'),
  isCompleted: z.boolean().describe('Whether the task is completed.'),
});

const CarePlanSectionSchema = z.object({
  title: z.string().describe('The title of this section of the care plan (e.g., "Nutrition", "Fitness").'),
  content: z.string().describe('A summary of the recommendations for this section.'),
  tasks: z.array(CarePlanTaskSchema).describe('A list of specific, actionable tasks for the member.'),
});

const CarePlanSchema = z.object({
  introduction: z.string().describe('A brief, encouraging introduction to the care plan.'),
  sections: z.array(CarePlanSectionSchema).describe('The different sections of the care plan.'),
});

const GenerateCarePlanOutputSchema = z.object({
  plan: CarePlanSchema,
});
export type GenerateCarePlanOutput = z.infer<typeof GenerateCarePlanOutputSchema>;
export type CarePlan = z.infer<typeof CarePlanSchema>;


export async function generateCarePlan(input: GenerateCarePlanInput): Promise<GenerateCarePlanOutput> {
  return generateCarePlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCarePlanPrompt',
  input: { schema: GenerateCarePlanInputSchema },
  output: { schema: GenerateCarePlanOutputSchema },
  prompt: `You are an expert health and wellness coach AI. Your task is to create a personalized, dynamic care plan for a member.

  Generate a structured care plan based on the following information. The plan should be encouraging, actionable, and tailored to the individual. Create at least 3 sections (e.g., Nutrition, Fitness, Mindfulness) with at least 3 actionable tasks in each.

  Member Persona: {{{memberPersona}}}
  Health Data: {{{healthData}}}
  Goals: {{{goals}}}
  
  Generate the care plan.`,
});

const generateCarePlanFlow = ai.defineFlow(
  {
    name: 'generateCarePlanFlow',
    inputSchema: GenerateCarePlanInputSchema,
    outputSchema: GenerateCarePlanOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
