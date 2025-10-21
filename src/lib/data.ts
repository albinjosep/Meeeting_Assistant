import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

type User = {
  name: string;
  avatar: ImagePlaceholder;
  initials: string;
};

export const user: User = {
  name: 'Alex Doe',
  avatar: PlaceHolderImages.find((img) => img.id === 'avatar-1')!,
  initials: 'AD',
};

type Attendee = {
  name: string;
  avatar: ImagePlaceholder;
};

type Meeting = {
  id: string;
  title: string;
  type: 'internal-sync' | 'sales-call' | 'client-review';
  status: 'upcoming' | 'past' | 'live';
  startTime: Date;
  durationMinutes: number;
  attendees: Attendee[];
};

const now = new Date();

export const meetings: Meeting[] = [
  {
    id: 'm1',
    title: 'Q4 Strategy Review',
    type: 'internal-sync',
    status: 'upcoming',
    startTime: new Date(now.getTime() + 2 * 60 * 60 * 1000), // 2 hours from now
    durationMinutes: 45,
    attendees: [
      {
        name: 'Sarah Lee',
        avatar: PlaceHolderImages.find((img) => img.id === 'avatar-2')!,
      },
      {
        name: 'Tom Chen',
        avatar: PlaceHolderImages.find((img) => img.id === 'avatar-3')!,
      },
      {
        name: 'Priya Sharma',
        avatar: PlaceHolderImages.find((img) => img.id === 'avatar-4')!,
      },
    ],
  },
  {
    id: 'm2',
    title: 'Project Phoenix Kick-off',
    type: 'client-review',
    status: 'upcoming',
    startTime: new Date(now.getTime() + 26 * 60 * 60 * 1000), // tomorrow
    durationMinutes: 60,
    attendees: [
      {
        name: 'David Kim',
        avatar: PlaceHolderImages.find((img) => img.id === 'avatar-5')!,
      },
      {
        name: 'Maria Garcia',
        avatar: PlaceHolderImages.find((img) => img.id === 'avatar-6')!,
      },
    ],
  },
  {
    id: 'm3',
    title: 'Acme Corp. Demo',
    type: 'sales-call',
    status: 'past',
    startTime: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    durationMinutes: 30,
    attendees: [
      {
        name: 'Sarah Lee',
        avatar: PlaceHolderImages.find((img) => img.id === 'avatar-2')!,
      },
    ],
  },
  {
    id: 'm4',
    title: 'Marketing Weekly Sync',
    type: 'internal-sync',
    status: 'past',
    startTime: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    durationMinutes: 45,
    attendees: [
      {
        name: 'Priya Sharma',
        avatar: PlaceHolderImages.find((img) => img.id === 'avatar-4')!,
      },
      {
        name: 'Tom Chen',
        avatar: PlaceHolderImages.find((img) => img.id === 'avatar-3')!,
      },
    ],
  },
];

type ActionItem = {
  id: string;
  task: string;
  owner: string;
  status: 'Done' | 'In Progress' | 'To Do';
  dueDate: Date;
  meetingId: string;
};

export const actionItems: ActionItem[] = [
  {
    id: 'a1',
    task: 'Finalize Q4 budget proposal for review',
    owner: 'Alex Doe',
    status: 'In Progress',
    dueDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
    meetingId: 'm4',
  },
  {
    id: 'a2',
    task: 'Send follow-up email to Acme Corp with pricing info',
    owner: 'Sarah Lee',
    status: 'Done',
    dueDate: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
    meetingId: 'm3',
  },
  {
    id: 'a3',
    task: 'Draft initial project plan for Phoenix',
    owner: 'Alex Doe',
    status: 'To Do',
    dueDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000),
    meetingId: 'm2',
  },
  {
    id: 'a4',
    task: 'Update social media content calendar',
    owner: 'Priya Sharma',
    status: 'In Progress',
    dueDate: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000),
    meetingId: 'm4',
  },
];

export const mockTranscript = `
Alex Doe: Alright everyone, thanks for joining the weekly sync. Let's start with updates from marketing. Priya?

Priya Sharma: Thanks, Alex. The new ad campaign is performing above expectations. We're seeing a 20% higher CTR than the last one. I'll need to update the social media content calendar to align with the new messaging. I'll take that on.

Alex Doe: Great news, Priya. Tom, any updates from the product side?

Tom Chen: Yes, we've pushed the beta for the new analytics dashboard. We've got some early feedback, mostly positive. There are a few bug reports we're tracking. A key decision we made was to prioritize the PDF export feature based on user requests. That will be in the next sprint.

Alex Doe: Excellent. That was a key deliverable. What's the risk of timeline slippage on the full release?

Tom Chen: Minimal risk. The team is on track. We've allocated float time for any unexpected issues.

Alex Doe: Perfect. Finally, regarding the Q4 budget, I'm still working on the proposal. I'll need to finalize the Q4 budget proposal for review by this Friday. I'll own that. Any other business? No? Okay, thanks everyone.
`;
