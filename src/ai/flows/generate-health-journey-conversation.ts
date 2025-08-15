'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating realistic health journey conversations
 * between members and the Elyx team.
 *
 * generateHealthJourneyConversation - An async function that takes `ConversationInput` and returns `ConversationOutput`.
 * ConversationInput - The input type for the generateHealthJourneyConversation function.
 * ConversationOutput - The return type for the generateHealthJourneyConversation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConversationInputSchema = z.object({
  memberPersona: z
    .string()
    .describe('A description of the member, their personality, and background.'),
  healthData: z
    .string()
    .describe('The member’s relevant health data, including recent measurements, history, and goals.'),
  constraints: z
    .string()
    .describe(
      'Constraints for the conversation, such as the desired tone, topics to cover, and specific questions to ask.'
    ),
});
export type ConversationInput = z.infer<typeof ConversationInputSchema>;

const ConversationOutputSchema = z.object({
  conversation: z
    .string()
    .describe(
      'A realistic, WhatsApp-style conversation between the member and the Elyx team, incorporating the member persona, health data, and constraints.'
    ),
});
export type ConversationOutput = z.infer<typeof ConversationOutputSchema>;

export async function generateHealthJourneyConversation(
  input: ConversationInput
): Promise<ConversationOutput> {
  return generateHealthJourneyConversationFlow(input);
}

const generateConversationPrompt = ai.definePrompt({
  name: 'generateConversationPrompt',
  input: {schema: ConversationInputSchema},
  output: {schema: ConversationOutputSchema},
  prompt: `You are an AI assistant tasked with generating realistic conversations between a member and the Elyx team.

  The member persona is:
  {{memberPersona}}

  The member’s health data is:
  {{healthData}}

  The constraints for the conversation are:
  {{constraints}}

  Generate a conversation that adheres to the provided persona, incorporates the health data, and respects the given constraints. The conversation should be in a realistic, WhatsApp-style format.
  `,
});

const generateHealthJourneyConversationFlow = ai.defineFlow(
  {
    name: 'generateHealthJourneyConversationFlow',
    inputSchema: ConversationInputSchema,
    outputSchema: ConversationOutputSchema,
  },
  async input => {
    const {output} = await generateConversationPrompt(input);
    return output!;
  }
);
