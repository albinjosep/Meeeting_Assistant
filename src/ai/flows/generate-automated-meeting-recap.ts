'use server';
/**
 * @fileOverview Generates an automated meeting recap with decisions, risks, and owner assignments.
 *
 * - generateAutomatedMeetingRecap - A function that generates a meeting recap.
 * - GenerateAutomatedMeetingRecapInput - The input type for the generateAutomatedMeetingRecap function.
 * - GenerateAutomatedMeetingRecapOutput - The return type for the generateAutomatedMeetingRecap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAutomatedMeetingRecapInputSchema = z.object({
  meetingTranscript: z
    .string()
    .describe('The transcript of the meeting.'),
});
export type GenerateAutomatedMeetingRecapInput = z.infer<
  typeof GenerateAutomatedMeetingRecapInputSchema
>;

const GenerateAutomatedMeetingRecapOutputSchema = z.object({
  recap: z.string().describe('The generated meeting recap.'),
  decisions: z.array(z.string()).describe('The decisions made during the meeting.'),
  risks: z.array(z.string()).describe('The risks identified during the meeting.'),
  ownerAssignments: z
    .record(z.string(), z.string())
    .describe(
      'A map of action items to the assigned owner. The keys of the map are the action items, and the values are the names of the assigned owners.'
    ),
  sentiment: z.string().describe('Overall meeting sentiment analysis.'),
  knowledgeGaps: z.array(z.string()).describe('Knowledge gaps identified during the meeting.'),
});
export type GenerateAutomatedMeetingRecapOutput = z.infer<
  typeof GenerateAutomatedMeetingRecapOutputSchema
>;

export async function generateAutomatedMeetingRecap(
  input: GenerateAutomatedMeetingRecapInput
): Promise<GenerateAutomatedMeetingRecapOutput> {
  return generateAutomatedMeetingRecapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAutomatedMeetingRecapPrompt',
  input: {schema: GenerateAutomatedMeetingRecapInputSchema},
  output: {schema: GenerateAutomatedMeetingRecapOutputSchema},
  prompt: `You are an AI assistant tasked with generating a meeting recap from a transcript.

  Your output will be used to create an automated summary, list decisions made, highlight risks, identify knowledge gaps, analyze sentiment and assign owners to action items.

  Analyze the following meeting transcript:
  {{{meetingTranscript}}}

  Generate a recap of the meeting. The recap should be concise and capture the key discussion points.

  Identify any decisions that were made during the meeting. List each decision in a bullet point.

  Identify any risks that were discussed during the meeting. List each risk in a bullet point.

  Identify any knowledge gaps that were surfaced during the meeting.

  Analyze the overall sentiment of the meeting (e.g., Positive, Neutral, Negative).

  Determine the action items discussed in the meeting, and assign an owner to each action item. Represent the assignments as a JSON map of action items to owner names. Be as concise as possible with action items.

  Ensure that the recap, decisions, risks, and owner assignments are extracted directly from the transcript.
  Format output as JSON.`,
});

const generateAutomatedMeetingRecapFlow = ai.defineFlow(
  {
    name: 'generateAutomatedMeetingRecapFlow',
    inputSchema: GenerateAutomatedMeetingRecapInputSchema,
    outputSchema: GenerateAutomatedMeetingRecapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
