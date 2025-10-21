// Calendar Integration Module for Call Companion MVP
// Handles Google Calendar and Outlook integrations

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  attendees: CalendarAttendee[];
  location?: string;
  meetingLink?: string;
  organizer: CalendarAttendee;
  status: 'confirmed' | 'tentative' | 'cancelled';
}

export interface CalendarAttendee {
  email: string;
  name?: string;
  responseStatus: 'accepted' | 'declined' | 'tentative' | 'needsAction';
}

export interface CalendarIntegration {
  provider: 'google' | 'outlook';
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
  userEmail: string;
}

export interface MeetingPrep {
  eventId: string;
  attendeeProfiles: AttendeeProfile[];
  suggestedTopics: string[];
  recentInteractions: RecentInteraction[];
  contextualNotes: string[];
}

export interface AttendeeProfile {
  email: string;
  name: string;
  company?: string;
  role?: string;
  linkedInProfile?: string;
  recentActivity?: string[];
}

export interface RecentInteraction {
  type: 'email' | 'meeting' | 'call';
  date: Date;
  subject: string;
  participants: string[];
  summary: string;
}

class CalendarService {
  private integrations: Map<string, CalendarIntegration> = new Map();

  // Google Calendar Integration
  async connectGoogleCalendar(authCode: string): Promise<CalendarIntegration> {
    try {
      // In a real implementation, this would exchange the auth code for tokens
      const mockIntegration: CalendarIntegration = {
        provider: 'google',
        accessToken: 'mock_google_access_token',
        refreshToken: 'mock_google_refresh_token',
        expiresAt: new Date(Date.now() + 3600000), // 1 hour from now
        userEmail: 'user@example.com'
      };

      this.integrations.set('google', mockIntegration);
      return mockIntegration;
    } catch (error) {
      throw new Error(`Failed to connect Google Calendar: ${error}`);
    }
  }

  // Outlook Integration
  async connectOutlook(authCode: string): Promise<CalendarIntegration> {
    try {
      // In a real implementation, this would exchange the auth code for tokens
      const mockIntegration: CalendarIntegration = {
        provider: 'outlook',
        accessToken: 'mock_outlook_access_token',
        refreshToken: 'mock_outlook_refresh_token',
        expiresAt: new Date(Date.now() + 3600000), // 1 hour from now
        userEmail: 'user@company.com'
      };

      this.integrations.set('outlook', mockIntegration);
      return mockIntegration;
    } catch (error) {
      throw new Error(`Failed to connect Outlook: ${error}`);
    }
  }

  // Fetch upcoming meetings
  async getUpcomingMeetings(provider: 'google' | 'outlook', days: number = 7): Promise<CalendarEvent[]> {
    const integration = this.integrations.get(provider);
    if (!integration) {
      throw new Error(`${provider} calendar not connected`);
    }

    // Mock data - in real implementation, this would call the respective APIs
    const mockEvents: CalendarEvent[] = [
      {
        id: 'event-1',
        title: 'Q4 Strategy Review',
        description: 'Quarterly business review with stakeholders',
        startTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
        endTime: new Date(Date.now() + 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // Tomorrow + 1 hour
        attendees: [
          { email: 'sarah@company.com', name: 'Sarah Johnson', responseStatus: 'accepted' },
          { email: 'mike@company.com', name: 'Mike Chen', responseStatus: 'tentative' },
          { email: 'lisa@company.com', name: 'Lisa Rodriguez', responseStatus: 'accepted' }
        ],
        location: 'Conference Room A',
        meetingLink: 'https://meet.google.com/abc-defg-hij',
        organizer: { email: 'user@company.com', name: 'Current User', responseStatus: 'accepted' },
        status: 'confirmed'
      },
      {
        id: 'event-2',
        title: 'Client Onboarding Call',
        description: 'Initial setup call with new enterprise client',
        startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Day after tomorrow
        endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000), // + 30 minutes
        attendees: [
          { email: 'client@enterprise.com', name: 'John Smith', responseStatus: 'accepted' },
          { email: 'support@company.com', name: 'Support Team', responseStatus: 'accepted' }
        ],
        meetingLink: 'https://zoom.us/j/123456789',
        organizer: { email: 'user@company.com', name: 'Current User', responseStatus: 'accepted' },
        status: 'confirmed'
      }
    ];

    return mockEvents;
  }

  // Generate meeting preparation pack
  async generateMeetingPrep(eventId: string): Promise<MeetingPrep> {
    // Mock implementation - in real app, this would analyze emails, CRM data, etc.
    const mockPrep: MeetingPrep = {
      eventId,
      attendeeProfiles: [
        {
          email: 'sarah@company.com',
          name: 'Sarah Johnson',
          company: 'TechCorp',
          role: 'VP of Sales',
          linkedInProfile: 'https://linkedin.com/in/sarahjohnson',
          recentActivity: [
            'Closed $50K deal with Enterprise Corp last week',
            'Attended SaaS Summit 2024',
            'Posted about AI trends in sales'
          ]
        },
        {
          email: 'mike@company.com',
          name: 'Mike Chen',
          company: 'TechCorp',
          role: 'Product Manager',
          recentActivity: [
            'Launched new feature set v2.1',
            'Conducted user research sessions',
            'Published product roadmap update'
          ]
        }
      ],
      suggestedTopics: [
        'Q4 sales performance and targets',
        'New product features and roadmap',
        'Competitive landscape analysis',
        'Customer feedback and feature requests'
      ],
      recentInteractions: [
        {
          type: 'email',
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          subject: 'Q4 Sales Targets Discussion',
          participants: ['sarah@company.com', 'user@company.com'],
          summary: 'Discussed increasing Q4 targets by 20% and resource allocation'
        },
        {
          type: 'meeting',
          date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          subject: 'Product Roadmap Review',
          participants: ['mike@company.com', 'user@company.com', 'team@company.com'],
          summary: 'Reviewed upcoming features and timeline adjustments'
        }
      ],
      contextualNotes: [
        'Sarah mentioned concerns about competitor pricing in last email',
        'Mike is working on AI integration features for Q1',
        'Team has been focused on enterprise customer feedback',
        'Budget discussions are ongoing for next quarter'
      ]
    };

    return mockPrep;
  }

  // Auto-schedule follow-up meetings
  async scheduleFollowUp(
    originalEventId: string,
    title: string,
    attendees: string[],
    durationMinutes: number = 30,
    daysFromNow: number = 7
  ): Promise<CalendarEvent> {
    // Mock implementation
    const followUpEvent: CalendarEvent = {
      id: `followup-${Date.now()}`,
      title,
      startTime: new Date(Date.now() + daysFromNow * 24 * 60 * 60 * 1000),
      endTime: new Date(Date.now() + daysFromNow * 24 * 60 * 60 * 1000 + durationMinutes * 60 * 1000),
      attendees: attendees.map(email => ({
        email,
        responseStatus: 'needsAction' as const
      })),
      organizer: { email: 'user@company.com', name: 'Current User', responseStatus: 'accepted' },
      status: 'confirmed'
    };

    return followUpEvent;
  }

  // Check integration status
  isConnected(provider: 'google' | 'outlook'): boolean {
    const integration = this.integrations.get(provider);
    return integration !== undefined && integration.expiresAt > new Date();
  }

  // Refresh access token
  async refreshAccessToken(provider: 'google' | 'outlook'): Promise<void> {
    const integration = this.integrations.get(provider);
    if (!integration) {
      throw new Error(`${provider} calendar not connected`);
    }

    // Mock token refresh
    integration.accessToken = `refreshed_${provider}_token_${Date.now()}`;
    integration.expiresAt = new Date(Date.now() + 3600000); // 1 hour from now
  }
}

// Export singleton instance
export const calendarService = new CalendarService();

// Utility functions
export const formatMeetingTime = (startTime: Date, endTime: Date): string => {
  const start = startTime.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
  const end = endTime.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
  return `${start} - ${end}`;
};

export const getMeetingDuration = (startTime: Date, endTime: Date): number => {
  return Math.round((endTime.getTime() - startTime.getTime()) / (1000 * 60)); // minutes
};

export const isUpcomingMeeting = (startTime: Date): boolean => {
  return startTime > new Date();
};

export const getTimeUntilMeeting = (startTime: Date): string => {
  const now = new Date();
  const diff = startTime.getTime() - now.getTime();
  
  if (diff < 0) return 'Past';
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
};