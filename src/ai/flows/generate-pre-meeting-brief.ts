'use server';

/**
 * @fileOverview Generates a pre-meeting brief by summarizing key information about decision-makers,
 * recent activities, and prior conversations from emails, CRM, and calendars.
 *
 * - generatePreMeetingBrief - A function that handles the pre-meeting brief generation process.
 * - GeneratePreMeetingBriefInput - The input type for the generatePreMeetingBrief function.
 * - GeneratePreMeetingBriefOutput - The return type for the generatePreMeetingBrief function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePreMeetingBriefInputSchema = z.object({
  emailData: z.string().describe('Email data related to the meeting.'),
  crmData: z.string().describe('CRM data related to the meeting participants.'),
  calendarData: z.string().describe('Calendar data including meeting details.'),
  meetingType: z.string().describe('Type of meeting (sales, internal sync, etc.)'),
});
export type GeneratePreMeetingBriefInput = z.infer<typeof GeneratePreMeetingBriefInputSchema>;

const GeneratePreMeetingBriefOutputSchema = z.object({
  brief: z.string().describe('A summary of key information for the meeting.'),
  talkingPoints: z.array(z.string()).describe('A list of talking points for the meeting.'),
});
export type GeneratePreMeetingBriefOutput = z.infer<typeof GeneratePreMeetingBriefOutputSchema>;

export async function generatePreMeetingBrief(input: GeneratePreMeetingBriefInput): Promise<GeneratePreMeetingBriefOutput> {
  return generatePreMeetingBriefFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePreMeetingBriefPrompt',
  input: {schema: GeneratePreMeetingBriefInputSchema},
  output: {schema: GeneratePreMeetingBriefOutputSchema},
  prompt: `You are an AI assistant helping users to prepare for meetings. Your task is to generate a pre-meeting brief based on the provided data.\n\nConsider the following information:\n\nMeeting Type: {{{meetingType}}}\n\nEmail Data: {{{emailData}}}\n\nCRM Data: {{{crmData}}}\n\nCalendar Data: {{{calendarData}}}\n\nGenerate a brief summary of key information and a list of talking points to help the user understand the context of the meeting and prepare effectively.\n\nBrief:\nTalking Points:`, 
});

const generatePreMeetingBriefFlow = ai.defineFlow(
  {
    name: 'generatePreMeetingBriefFlow',
    inputSchema: GeneratePreMeetingBriefInputSchema,
    outputSchema: GeneratePreMeetingBriefOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
