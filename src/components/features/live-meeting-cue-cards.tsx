'use client';
import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ScrollArea } from '../ui/scroll-area';
import { mockTranscript } from '@/lib/mock-data';
import { provideLiveMeetingCueCards } from '@/ai/flows/provide-live-meeting-cue-cards';
import { Lightbulb, Loader } from 'lucide-react';
import { Button } from '../ui/button';

type CueCards = {
  cueCards: string[];
};

export default function LiveMeetingCueCards() {
  const [cueCards, setCueCards] = useState<CueCards | null>(null);
  const [loading, setLoading] = useState(false);
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    setTranscript(mockTranscript.substring(0, 300));
  }, []);

  const handleGenerateCues = async () => {
    setLoading(true);
    try {
      const result = await provideLiveMeetingCueCards({
        meetingContext: transcript,
        priorMeetingFeaturesRequested: 'PDF export, Dark mode',
      });
      setCueCards(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Live Meeting Assistant</CardTitle>
        <CardDescription>
          Real-time intelligence to guide your conversation. Click generate to
          simulate.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold mb-2">Live Transcript</h3>
            <ScrollArea className="h-64 rounded-md border p-4 bg-muted/50">
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                {transcript}
              </p>
            </ScrollArea>
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">Cue Cards</h3>
              <Button
                size="sm"
                variant="secondary"
                onClick={handleGenerateCues}
                disabled={loading}
              >
                {loading && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                Generate Cues
              </Button>
            </div>
            <div className="h-64 space-y-3">
              {cueCards &&
                cueCards.cueCards.map((cue, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 animate-in fade-in-50 slide-in-from-bottom-2"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="p-2 bg-primary/10 rounded-full mt-1">
                      <Lightbulb className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-sm text-foreground flex-1 pt-1">
                      {cue}
                    </p>
                  </div>
                ))}
              {!cueCards && !loading && (
                <div className="h-full flex items-center justify-center text-sm text-muted-foreground">
                  AI cues will appear here during your call.
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
