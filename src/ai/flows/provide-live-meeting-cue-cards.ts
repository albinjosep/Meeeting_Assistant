'use server';
/**
 * @fileOverview A real-time meeting cue card provider AI agent.
 *
 * - provideLiveMeetingCueCards - A function that handles the generation of live meeting cue cards.
 * - ProvideLiveMeetingCueCardsInput - The input type for the provideLiveMeetingCueCards function.
 * - ProvideLiveMeetingCueCardsOutput - The return type for the provideLiveMeetingCueCards function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideLiveMeetingCueCardsInputSchema = z.object({
  meetingContext: z.string().describe('The current context of the meeting, including the transcript and any relevant notes.'),
  priorMeetingFeaturesRequested: z.string().optional().describe('A comma separated list of features requested in prior meetings.'),
});
export type ProvideLiveMeetingCueCardsInput = z.infer<typeof ProvideLiveMeetingCueCardsInputSchema>;

const ProvideLiveMeetingCueCardsOutputSchema = z.object({
  cueCards: z.array(z.string()).describe('An array of cue cards to display to the user during the meeting.'),
});
export type ProvideLiveMeetingCueCardsOutput = z.infer<typeof ProvideLiveMeetingCueCardsOutputSchema>;

export async function provideLiveMeetingCueCards(input: ProvideLiveMeetingCueCardsInput): Promise<ProvideLiveMeetingCueCardsOutput> {
  return provideLiveMeetingCueCardsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideLiveMeetingCueCardsPrompt',
  input: {schema: ProvideLiveMeetingCueCardsInputSchema},
  output: {schema: ProvideLiveMeetingCueCardsOutputSchema},
  prompt: `You are a real-time meeting assistant that provides helpful cue cards to the user during the meeting. The cue cards should be short and to the point, and should help the user guide the conversation effectively and address important topics.

Here is the current meeting context:
{{{meetingContext}}}

Here are features requested in prior meetings:
{{{priorMeetingFeaturesRequested}}}

Generate an array of cue cards based on the meeting context and prior meeting feature requests.

Example cue cards:
- Mention pricing tiers
- Remind of feature requested last week
`,
});

const provideLiveMeetingCueCardsFlow = ai.defineFlow(
  {
    name: 'provideLiveMeetingCueCardsFlow',
    inputSchema: ProvideLiveMeetingCueCardsInputSchema,
    outputSchema: ProvideLiveMeetingCueCardsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
