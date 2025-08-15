'use server';
/**
 * @fileOverview Provides AI-powered summaries of the rationale behind each health decision.
 *
 * - summarizeDecisionRationale - A function that summarizes the rationale behind a health decision.
 * - SummarizeDecisionRationaleInput - The input type for the summarizeDecisionRationale function.
 * - SummarizeDecisionRationaleOutput - The return type for the summarizeDecisionRationale function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDecisionRationaleInputSchema = z.object({
  decisionText: z.string().describe('The full text of the health decision.'),
  memberPersona: z.string().describe('The persona of the member.'),
  healthData: z.string().describe('The relevant health data for the member.'),
  constraints: z.string().describe('Any constraints that influenced the decision.'),
});
export type SummarizeDecisionRationaleInput = z.infer<typeof SummarizeDecisionRationaleInputSchema>;

const SummarizeDecisionRationaleOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the decision rationale.'),
});
export type SummarizeDecisionRationaleOutput = z.infer<typeof SummarizeDecisionRationaleOutputSchema>;

export async function summarizeDecisionRationale(input: SummarizeDecisionRationaleInput): Promise<SummarizeDecisionRationaleOutput> {
  return summarizeDecisionRationaleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeDecisionRationalePrompt',
  input: {schema: SummarizeDecisionRationaleInputSchema},
  output: {schema: SummarizeDecisionRationaleOutputSchema},
  prompt: `You are an AI assistant that summarizes health decision rationales.

  Based on the following information, provide a concise summary of the decision rationale:

  Member Persona: {{{memberPersona}}}
  Health Data: {{{healthData}}}
  Decision Text: {{{decisionText}}}
  Constraints: {{{constraints}}}

  Summary:`,
});

const summarizeDecisionRationaleFlow = ai.defineFlow(
  {
    name: 'summarizeDecisionRationaleFlow',
    inputSchema: SummarizeDecisionRationaleInputSchema,
    outputSchema: SummarizeDecisionRationaleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
