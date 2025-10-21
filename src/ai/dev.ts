import { config } from 'dotenv';
config();

import '@/ai/flows/create-action-tracker.ts';
import '@/ai/flows/generate-pre-meeting-brief.ts';
import '@/ai/flows/provide-live-meeting-cue-cards.ts';
import '@/ai/flows/generate-automated-meeting-recap.ts';