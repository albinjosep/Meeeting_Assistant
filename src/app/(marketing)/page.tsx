import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check } from 'lucide-react';
import React from 'react';

const features = {
  preMeeting: [
    'Details about every participant',
    'A strategic POV for the account and meeting',
    'Recent updates about the account or deal',
    'Talking points specific to the meeting agenda',
  ],
  liveMeeting: [
    'Real-time Ask AI',
    'Real-time guidance',
    'Real-time answers for any question',
    'Real-time meeting transcription',
  ],
  postMeeting: [
    'Overall meeting sentiment analysis',
    'Knowledge gap identification',
    'Summary of actions and next steps',
    'Full meeting transcript',
  ],
};

export default function LandingPage() {
  return (
    <main className="flex-1 bg-background">
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                  Your AI-native meeting intelligence assistant.
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Your day is filled with back-to-back meetings. Using Call
                  Companion, you are able to prep and brief your team before the
                  meeting, address ad hoc questions during the meeting, and when
                  the meeting is finished, deliver a recap with key actions and
                  next steps.
                </p>
              </div>
            </div>
            <img
              src="https://picsum.photos/seed/1/600/400"
              data-ai-hint="abstract office"
              width="600"
              height="400"
              alt="Hero"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
            />
          </div>
        </div>
      </section>
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Features
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Everything you need to be prepared, present, and productive.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-3 md:gap-12 lg:max-w-none lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">
                  Pre-Meeting Intelligence
                </CardTitle>
                <CardDescription>
                  Contextualized meeting preparation. Always up-to-date and
                  automatically available for you before every call or meeting.
                </CardDescription>
              </CardHeader>
              <div className="px-6 pb-6">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {features.preMeeting.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="w-4 h-4 mr-2 mt-1 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">
                  Live Meeting Guidance
                </CardTitle>
                <CardDescription>
                  Real-time intelligence for every meeting. Works alongside
                  your Zoom, Google Meet, or meeting tool, right on your
                  desktop.
                </CardDescription>
              </CardHeader>
              <div className="px-6 pb-6">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {features.liveMeeting.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="w-4 h-4 mr-2 mt-1 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">
                  Post Meeting Insights
                </CardTitle>
                <CardDescription>
                  Automated post meeting analysis. A comprehensive summary of
                  the meeting, actions, and next steps immediately delivered.
                </CardDescription>
              </CardHeader>
              <div className="px-6 pb-6">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {features.postMeeting.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="w-4 h-4 mr-2 mt-1 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
