'use server';

/**
 * @fileOverview Creates an action tracker from a meeting recap, extracting next steps and assigned owners.
 *
 * - createActionTracker - A function that generates the action tracker.
 * - CreateActionTrackerInput - The input type for the createActionTracker function.
 * - CreateActionTrackerOutput - The return type for the createActionTracker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreateActionTrackerInputSchema = z.object({
  meetingRecap: z
    .string()
    .describe('The recap of the meeting, including decisions, risks, and assignments.'),
});
export type CreateActionTrackerInput = z.infer<typeof CreateActionTrackerInputSchema>;

const CreateActionTrackerOutputSchema = z.object({
  actionItems: z.array(
    z.object({
      task: z.string().describe('The description of the action item.'),
      owner: z.string().describe('The person responsible for the action item.'),
    })
  ).describe('A list of action items with assigned owners derived from the meeting recap.'),
});
export type CreateActionTrackerOutput = z.infer<typeof CreateActionTrackerOutputSchema>;

export async function createActionTracker(input: CreateActionTrackerInput): Promise<CreateActionTrackerOutput> {
  return createActionTrackerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'createActionTrackerPrompt',
  input: {schema: CreateActionTrackerInputSchema},
  output: {schema: CreateActionTrackerOutputSchema},
  prompt: `You are an AI assistant tasked with creating an action tracker from a meeting recap.
  Extract the next steps and their assigned owners from the meeting recap provided.
  Format the output as a JSON array of objects, where each object has a "task" and an "owner" field.

  Meeting Recap: {{{meetingRecap}}}
  `,
});

const createActionTrackerFlow = ai.defineFlow(
  {
    name: 'createActionTrackerFlow',
    inputSchema: CreateActionTrackerInputSchema,
    outputSchema: CreateActionTrackerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
