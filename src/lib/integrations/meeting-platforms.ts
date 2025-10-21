// Meeting Platforms Integration Module for Call Companion MVP
// Handles Zoom, Google Meet, and Microsoft Teams integrations

export interface MeetingPlatformIntegration {
  provider: 'zoom' | 'google-meet' | 'teams';
  accessToken: string;
  refreshToken?: string;
  expiresAt: Date;
  userId: string;
  webhookUrl?: string;
}

export interface MeetingSession {
  id: string;
  platform: 'zoom' | 'google-meet' | 'teams';
  meetingId: string;
  title: string;
  startTime: Date;
  endTime?: Date;
  participants: MeetingParticipant[];
  transcript: TranscriptSegment[];
  recordings?: MeetingRecording[];
  status: 'scheduled' | 'in-progress' | 'ended';
}

export interface MeetingParticipant {
  id: string;
  name: string;
  email?: string;
  joinTime: Date;
  leaveTime?: Date;
  role: 'host' | 'co-host' | 'participant';
  isRecording?: boolean;
  isMuted?: boolean;
  hasVideo?: boolean;
}

export interface TranscriptSegment {
  id: string;
  speakerId: string;
  speakerName: string;
  text: string;
  timestamp: Date;
  confidence: number;
  language?: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
  keywords?: string[];
}

export interface MeetingRecording {
  id: string;
  type: 'audio' | 'video' | 'transcript';
  url: string;
  size: number;
  duration?: number;
  downloadUrl?: string;
  expiresAt?: Date;
}

export interface RealTimeEvent {
  type: 'participant_joined' | 'participant_left' | 'transcript_segment' | 'recording_started' | 'recording_stopped';
  timestamp: Date;
  data: any;
  meetingId: string;
}

class MeetingPlatformsService {
  private integrations: Map<string, MeetingPlatformIntegration> = new Map();
  private activeSessions: Map<string, MeetingSession> = new Map();
  private eventListeners: Map<string, (event: RealTimeEvent) => void> = new Map();

  // Zoom Integration
  async connectZoom(accessToken: string, refreshToken: string): Promise<MeetingPlatformIntegration> {
    try {
      const integration: MeetingPlatformIntegration = {
        provider: 'zoom',
        accessToken,
        refreshToken,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
        userId: 'zoom_user_123',
        webhookUrl: 'https://your-app.com/webhooks/zoom'
      };

      this.integrations.set('zoom', integration);
      return integration;
    } catch (error) {
      throw new Error(`Failed to connect Zoom: ${error}`);
    }
  }

  // Google Meet Integration
  async connectGoogleMeet(accessToken: string): Promise<MeetingPlatformIntegration> {
    try {
      const integration: MeetingPlatformIntegration = {
        provider: 'google-meet',
        accessToken,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
        userId: 'google_user_456'
      };

      this.integrations.set('google-meet', integration);
      return integration;
    } catch (error) {
      throw new Error(`Failed to connect Google Meet: ${error}`);
    }
  }

  // Microsoft Teams Integration
  async connectTeams(accessToken: string): Promise<MeetingPlatformIntegration> {
    try {
      const integration: MeetingPlatformIntegration = {
        provider: 'teams',
        accessToken,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
        userId: 'teams_user_789'
      };

      this.integrations.set('teams', integration);
      return integration;
    } catch (error) {
      throw new Error(`Failed to connect Microsoft Teams: ${error}`);
    }
  }

  // Start real-time transcription for a meeting
  async startTranscription(
    platform: 'zoom' | 'google-meet' | 'teams',
    meetingId: string
  ): Promise<MeetingSession> {
    const integration = this.integrations.get(platform);
    if (!integration) {
      throw new Error(`${platform} not connected`);
    }

    // Create new meeting session
    const session: MeetingSession = {
      id: `session-${Date.now()}`,
      platform,
      meetingId,
      title: 'Live Meeting Session',
      startTime: new Date(),
      participants: [],
      transcript: [],
      status: 'in-progress'
    };

    this.activeSessions.set(session.id, session);

    // Start mock transcription simulation
    this.simulateRealTimeTranscription(session.id);

    return session;
  }

  // Stop transcription
  async stopTranscription(sessionId: string): Promise<void> {
    const session = this.activeSessions.get(sessionId);
    if (session) {
      session.status = 'ended';
      session.endTime = new Date();
    }
  }

  // Get meeting recordings
  async getMeetingRecordings(
    platform: 'zoom' | 'google-meet' | 'teams',
    meetingId: string
  ): Promise<MeetingRecording[]> {
    const integration = this.integrations.get(platform);
    if (!integration) {
      throw new Error(`${platform} not connected`);
    }

    // Mock recordings data
    const mockRecordings: MeetingRecording[] = [
      {
        id: 'recording-1',
        type: 'video',
        url: 'https://recordings.zoom.us/rec/play/video123',
        size: 157286400, // ~150MB
        duration: 3600, // 1 hour
        downloadUrl: 'https://recordings.zoom.us/rec/download/video123',
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
      },
      {
        id: 'recording-2',
        type: 'audio',
        url: 'https://recordings.zoom.us/rec/play/audio123',
        size: 52428800, // ~50MB
        duration: 3600,
        downloadUrl: 'https://recordings.zoom.us/rec/download/audio123',
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      },
      {
        id: 'recording-3',
        type: 'transcript',
        url: 'https://recordings.zoom.us/rec/play/transcript123',
        size: 1048576, // ~1MB
        downloadUrl: 'https://recordings.zoom.us/rec/download/transcript123',
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    ];

    return mockRecordings;
  }

  // Get meeting participants
  async getMeetingParticipants(
    platform: 'zoom' | 'google-meet' | 'teams',
    meetingId: string
  ): Promise<MeetingParticipant[]> {
    const integration = this.integrations.get(platform);
    if (!integration) {
      throw new Error(`${platform} not connected`);
    }

    // Mock participants data
    const mockParticipants: MeetingParticipant[] = [
      {
        id: 'participant-1',
        name: 'Sarah Johnson',
        email: 'sarah@company.com',
        joinTime: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        role: 'host',
        isRecording: true,
        isMuted: false,
        hasVideo: true
      },
      {
        id: 'participant-2',
        name: 'Mike Chen',
        email: 'mike@company.com',
        joinTime: new Date(Date.now() - 25 * 60 * 1000), // 25 minutes ago
        role: 'participant',
        isRecording: false,
        isMuted: true,
        hasVideo: true
      },
      {
        id: 'participant-3',
        name: 'Lisa Rodriguez',
        email: 'lisa@company.com',
        joinTime: new Date(Date.now() - 20 * 60 * 1000), // 20 minutes ago
        role: 'participant',
        isRecording: false,
        isMuted: false,
        hasVideo: false
      }
    ];

    return mockParticipants;
  }

  // Get live transcript
  getLiveTranscript(sessionId: string): TranscriptSegment[] {
    const session = this.activeSessions.get(sessionId);
    return session?.transcript || [];
  }

  // Add event listener for real-time updates
  addEventListener(eventType: string, callback: (event: RealTimeEvent) => void): void {
    this.eventListeners.set(eventType, callback);
  }

  // Remove event listener
  removeEventListener(eventType: string): void {
    this.eventListeners.delete(eventType);
  }

  // Simulate real-time transcription (for demo purposes)
  private simulateRealTimeTranscription(sessionId: string): void {
    const session = this.activeSessions.get(sessionId);
    if (!session) return;

    const mockTranscriptSegments = [
      { speaker: 'Sarah Johnson', text: "Good morning everyone, let's start with the quarterly review." },
      { speaker: 'Mike Chen', text: "Thanks Sarah. I've prepared the technical roadmap slides." },
      { speaker: 'Lisa Rodriguez', text: "Great! I'm excited to see the progress on the AI features." },
      { speaker: 'Sarah Johnson', text: "Before we dive in, any questions about the agenda?" },
      { speaker: 'Mike Chen', text: "I think we should also discuss the integration timeline." },
      { speaker: 'Lisa Rodriguez', text: "Agreed. The client is asking about deployment schedules." },
      { speaker: 'Sarah Johnson', text: "Perfect. Let's address that in the technical section." },
      { speaker: 'Mike Chen', text: "I'll share my screen now to show the architecture diagram." },
      { speaker: 'Lisa Rodriguez', text: "This looks comprehensive. How does it handle scalability?" },
      { speaker: 'Sarah Johnson', text: "That's a great question. Mike, can you elaborate on that?" }
    ];

    let segmentIndex = 0;
    const interval = setInterval(() => {
      if (segmentIndex >= mockTranscriptSegments.length || session.status !== 'in-progress') {
        clearInterval(interval);
        return;
      }

      const segment: TranscriptSegment = {
        id: `segment-${Date.now()}-${segmentIndex}`,
        speakerId: `speaker-${segmentIndex % 3 + 1}`,
        speakerName: mockTranscriptSegments[segmentIndex].speaker,
        text: mockTranscriptSegments[segmentIndex].text,
        timestamp: new Date(),
        confidence: 0.85 + Math.random() * 0.15, // 85-100% confidence
        language: 'en-US',
        sentiment: ['positive', 'neutral', 'negative'][Math.floor(Math.random() * 3)] as any,
        keywords: this.extractKeywords(mockTranscriptSegments[segmentIndex].text)
      };

      session.transcript.push(segment);

      // Emit real-time event
      const event: RealTimeEvent = {
        type: 'transcript_segment',
        timestamp: new Date(),
        data: segment,
        meetingId: session.meetingId
      };

      const listener = this.eventListeners.get('transcript_segment');
      if (listener) {
        listener(event);
      }

      segmentIndex++;
    }, 3000); // New segment every 3 seconds
  }

  // Extract keywords from text (simple implementation)
  private extractKeywords(text: string): string[] {
    const commonWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they'];
    
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(word => word.length > 3 && !commonWords.includes(word))
      .slice(0, 3); // Return top 3 keywords
  }

  // Check integration status
  isConnected(platform: 'zoom' | 'google-meet' | 'teams'): boolean {
    const integration = this.integrations.get(platform);
    return integration !== undefined && integration.expiresAt > new Date();
  }

  // Get active sessions
  getActiveSessions(): MeetingSession[] {
    return Array.from(this.activeSessions.values()).filter(session => session.status === 'in-progress');
  }

  // Get session by ID
  getSession(sessionId: string): MeetingSession | null {
    return this.activeSessions.get(sessionId) || null;
  }

  // Export transcript
  async exportTranscript(sessionId: string, format: 'txt' | 'json' | 'srt'): Promise<string> {
    const session = this.activeSessions.get(sessionId);
    if (!session) {
      throw new Error('Session not found');
    }

    switch (format) {
      case 'txt':
        return session.transcript
          .map(segment => `${segment.speakerName}: ${segment.text}`)
          .join('\n');
      
      case 'json':
        return JSON.stringify(session.transcript, null, 2);
      
      case 'srt':
        return session.transcript
          .map((segment, index) => {
            const start = this.formatSRTTime(segment.timestamp);
            const end = this.formatSRTTime(new Date(segment.timestamp.getTime() + 3000)); // 3 seconds duration
            return `${index + 1}\n${start} --> ${end}\n${segment.speakerName}: ${segment.text}\n`;
          })
          .join('\n');
      
      default:
        throw new Error('Unsupported format');
    }
  }

  // Format time for SRT subtitle format
  private formatSRTTime(date: Date): string {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    const milliseconds = date.getMilliseconds().toString().padStart(3, '0');
    return `${hours}:${minutes}:${seconds},${milliseconds}`;
  }
}

// Export singleton instance
export const meetingPlatformsService = new MeetingPlatformsService();

// Utility functions
export const formatMeetingDuration = (startTime: Date, endTime?: Date): string => {
  const end = endTime || new Date();
  const durationMs = end.getTime() - startTime.getTime();
  const minutes = Math.floor(durationMs / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  if (hours > 0) {
    return `${hours}h ${remainingMinutes}m`;
  }
  return `${minutes}m`;
};

export const getParticipantStatus = (participant: MeetingParticipant): string => {
  const statuses = [];
  if (participant.isMuted) statuses.push('Muted');
  if (!participant.hasVideo) statuses.push('No Video');
  if (participant.isRecording) statuses.push('Recording');
  return statuses.length > 0 ? statuses.join(', ') : 'Active';
};

export const calculateSpeakingTime = (transcript: TranscriptSegment[], speakerName: string): number => {
  const speakerSegments = transcript.filter(segment => segment.speakerName === speakerName);
  return speakerSegments.length * 3; // Assuming 3 seconds per segment on average
};

export const getMostActiveSpeaker = (transcript: TranscriptSegment[]): string => {
  const speakerCounts = transcript.reduce((acc, segment) => {
    acc[segment.speakerName] = (acc[segment.speakerName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return Object.entries(speakerCounts)
    .sort(([,a], [,b]) => b - a)[0]?.[0] || 'Unknown';
};