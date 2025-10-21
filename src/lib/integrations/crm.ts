// CRM Integration Module for Call Companion MVP
// Handles HubSpot and Salesforce integrations

export interface CRMContact {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  company?: string;
  jobTitle?: string;
  phone?: string;
  lastContactDate?: Date;
  leadScore?: number;
  dealStage?: string;
  tags: string[];
  customFields: Record<string, any>;
}

export interface CRMDeal {
  id: string;
  name: string;
  amount: number;
  stage: string;
  probability: number;
  closeDate: Date;
  contactIds: string[];
  companyId?: string;
  ownerId: string;
  lastActivity?: Date;
  notes: string[];
}

export interface CRMCompany {
  id: string;
  name: string;
  domain?: string;
  industry?: string;
  size?: string;
  revenue?: number;
  location?: string;
  lastContactDate?: Date;
  dealIds: string[];
}

export interface CRMActivity {
  id: string;
  type: 'call' | 'email' | 'meeting' | 'note' | 'task';
  subject: string;
  description?: string;
  date: Date;
  contactIds: string[];
  dealId?: string;
  outcome?: string;
  nextSteps?: string[];
}

export interface CRMIntegration {
  provider: 'hubspot' | 'salesforce';
  accessToken: string;
  refreshToken?: string;
  instanceUrl?: string; // For Salesforce
  expiresAt: Date;
  userId: string;
}

export interface MeetingContext {
  contacts: CRMContact[];
  deals: CRMDeal[];
  companies: CRMCompany[];
  recentActivities: CRMActivity[];
  suggestedActions: string[];
  riskFactors: string[];
  opportunities: string[];
}

class CRMService {
  private integrations: Map<string, CRMIntegration> = new Map();

  // HubSpot Integration
  async connectHubSpot(accessToken: string): Promise<CRMIntegration> {
    try {
      const integration: CRMIntegration = {
        provider: 'hubspot',
        accessToken,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
        userId: 'hubspot_user_123'
      };

      this.integrations.set('hubspot', integration);
      return integration;
    } catch (error) {
      throw new Error(`Failed to connect HubSpot: ${error}`);
    }
  }

  // Salesforce Integration
  async connectSalesforce(accessToken: string, instanceUrl: string, refreshToken?: string): Promise<CRMIntegration> {
    try {
      const integration: CRMIntegration = {
        provider: 'salesforce',
        accessToken,
        refreshToken,
        instanceUrl,
        expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours
        userId: 'salesforce_user_456'
      };

      this.integrations.set('salesforce', integration);
      return integration;
    } catch (error) {
      throw new Error(`Failed to connect Salesforce: ${error}`);
    }
  }

  // Search contacts by email
  async searchContactsByEmail(provider: 'hubspot' | 'salesforce', emails: string[]): Promise<CRMContact[]> {
    const integration = this.integrations.get(provider);
    if (!integration) {
      throw new Error(`${provider} not connected`);
    }

    // Mock data - in real implementation, this would call the respective APIs
    const mockContacts: CRMContact[] = [
      {
        id: 'contact-1',
        email: 'sarah@techcorp.com',
        firstName: 'Sarah',
        lastName: 'Johnson',
        company: 'TechCorp Inc.',
        jobTitle: 'VP of Sales',
        phone: '+1-555-0123',
        lastContactDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        leadScore: 85,
        dealStage: 'Negotiation',
        tags: ['enterprise', 'hot-lead', 'decision-maker'],
        customFields: {
          budget: 100000,
          timeline: 'Q1 2024',
          painPoints: ['manual processes', 'data silos']
        }
      },
      {
        id: 'contact-2',
        email: 'mike@techcorp.com',
        firstName: 'Mike',
        lastName: 'Chen',
        company: 'TechCorp Inc.',
        jobTitle: 'CTO',
        phone: '+1-555-0124',
        lastContactDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        leadScore: 75,
        dealStage: 'Technical Evaluation',
        tags: ['technical', 'influencer'],
        customFields: {
          techStack: ['React', 'Node.js', 'PostgreSQL'],
          concerns: ['security', 'scalability']
        }
      }
    ];

    return mockContacts.filter(contact => emails.includes(contact.email));
  }

  // Get deals associated with contacts
  async getDealsForContacts(provider: 'hubspot' | 'salesforce', contactIds: string[]): Promise<CRMDeal[]> {
    const integration = this.integrations.get(provider);
    if (!integration) {
      throw new Error(`${provider} not connected`);
    }

    const mockDeals: CRMDeal[] = [
      {
        id: 'deal-1',
        name: 'TechCorp Enterprise License',
        amount: 150000,
        stage: 'Negotiation',
        probability: 75,
        closeDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        contactIds: ['contact-1', 'contact-2'],
        ownerId: 'user-123',
        lastActivity: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        notes: [
          'Client is very interested in AI features',
          'Budget approved, waiting on technical review',
          'Competitor comparison requested'
        ]
      }
    ];

    return mockDeals.filter(deal => 
      deal.contactIds.some(id => contactIds.includes(id))
    );
  }

  // Get recent activities for contacts
  async getRecentActivities(provider: 'hubspot' | 'salesforce', contactIds: string[], days: number = 30): Promise<CRMActivity[]> {
    const integration = this.integrations.get(provider);
    if (!integration) {
      throw new Error(`${provider} not connected`);
    }

    const mockActivities: CRMActivity[] = [
      {
        id: 'activity-1',
        type: 'email',
        subject: 'Follow-up on pricing discussion',
        description: 'Sent detailed pricing breakdown and ROI analysis',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        contactIds: ['contact-1'],
        dealId: 'deal-1',
        outcome: 'Positive response, requested demo',
        nextSteps: ['Schedule technical demo', 'Prepare security documentation']
      },
      {
        id: 'activity-2',
        type: 'call',
        subject: 'Technical requirements discussion',
        description: '45-minute call about integration requirements and API capabilities',
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        contactIds: ['contact-2'],
        dealId: 'deal-1',
        outcome: 'Technical fit confirmed',
        nextSteps: ['Provide API documentation', 'Schedule security review']
      },
      {
        id: 'activity-3',
        type: 'meeting',
        subject: 'Quarterly Business Review',
        description: 'Discussed Q4 goals and expansion opportunities',
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        contactIds: ['contact-1', 'contact-2'],
        outcome: 'Identified upsell opportunities',
        nextSteps: ['Prepare expansion proposal', 'Schedule follow-up meeting']
      }
    ];

    const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    return mockActivities.filter(activity => 
      activity.date >= cutoffDate &&
      activity.contactIds.some(id => contactIds.includes(id))
    );
  }

  // Generate meeting context from CRM data
  async generateMeetingContext(provider: 'hubspot' | 'salesforce', attendeeEmails: string[]): Promise<MeetingContext> {
    const contacts = await this.searchContactsByEmail(provider, attendeeEmails);
    const contactIds = contacts.map(c => c.id);
    const deals = await this.getDealsForContacts(provider, contactIds);
    const activities = await this.getRecentActivities(provider, contactIds);

    // Mock companies data
    const companies: CRMCompany[] = [
      {
        id: 'company-1',
        name: 'TechCorp Inc.',
        domain: 'techcorp.com',
        industry: 'Technology',
        size: '500-1000 employees',
        revenue: 50000000,
        location: 'San Francisco, CA',
        lastContactDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        dealIds: ['deal-1']
      }
    ];

    // Generate AI-powered suggestions
    const suggestedActions = [
      'Mention the new AI features that align with their tech stack',
      'Address security concerns raised in previous calls',
      'Discuss expansion opportunities for Q1 2024',
      'Present ROI calculator based on their company size'
    ];

    const riskFactors = [
      'Deal has been in negotiation stage for 3 weeks',
      'Competitor evaluation mentioned in recent notes',
      'Technical concerns about scalability need addressing'
    ];

    const opportunities = [
      'High lead score (85) indicates strong buying intent',
      'Budget already approved according to custom fields',
      'Multiple stakeholders engaged in the process',
      'Expansion potential identified in recent QBR'
    ];

    return {
      contacts,
      deals,
      companies,
      recentActivities: activities,
      suggestedActions,
      riskFactors,
      opportunities
    };
  }

  // Create activity record
  async createActivity(
    provider: 'hubspot' | 'salesforce',
    activity: Omit<CRMActivity, 'id'>
  ): Promise<CRMActivity> {
    const integration = this.integrations.get(provider);
    if (!integration) {
      throw new Error(`${provider} not connected`);
    }

    const newActivity: CRMActivity = {
      ...activity,
      id: `activity-${Date.now()}`
    };

    // In real implementation, this would create the activity via API
    console.log(`Created activity in ${provider}:`, newActivity);
    
    return newActivity;
  }

  // Update deal stage
  async updateDealStage(
    provider: 'hubspot' | 'salesforce',
    dealId: string,
    newStage: string,
    notes?: string
  ): Promise<void> {
    const integration = this.integrations.get(provider);
    if (!integration) {
      throw new Error(`${provider} not connected`);
    }

    // In real implementation, this would update the deal via API
    console.log(`Updated deal ${dealId} in ${provider} to stage: ${newStage}`);
    if (notes) {
      console.log(`Added notes: ${notes}`);
    }
  }

  // Sync meeting outcomes to CRM
  async syncMeetingOutcomes(
    provider: 'hubspot' | 'salesforce',
    meetingData: {
      subject: string;
      attendeeEmails: string[];
      summary: string;
      nextSteps: string[];
      dealUpdates?: { dealId: string; newStage?: string; notes?: string }[];
    }
  ): Promise<void> {
    const contacts = await this.searchContactsByEmail(provider, meetingData.attendeeEmails);
    const contactIds = contacts.map(c => c.id);

    // Create meeting activity
    await this.createActivity(provider, {
      type: 'meeting',
      subject: meetingData.subject,
      description: meetingData.summary,
      date: new Date(),
      contactIds,
      nextSteps: meetingData.nextSteps
    });

    // Update deals if specified
    if (meetingData.dealUpdates) {
      for (const update of meetingData.dealUpdates) {
        if (update.newStage) {
          await this.updateDealStage(provider, update.dealId, update.newStage, update.notes);
        }
      }
    }
  }

  // Check integration status
  isConnected(provider: 'hubspot' | 'salesforce'): boolean {
    const integration = this.integrations.get(provider);
    return integration !== undefined && integration.expiresAt > new Date();
  }

  // Get integration info
  getIntegrationInfo(provider: 'hubspot' | 'salesforce'): CRMIntegration | null {
    return this.integrations.get(provider) || null;
  }
}

// Export singleton instance
export const crmService = new CRMService();

// Utility functions
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export const getLeadScoreColor = (score: number): string => {
  if (score >= 80) return 'text-green-600 bg-green-100';
  if (score >= 60) return 'text-yellow-600 bg-yellow-100';
  return 'text-red-600 bg-red-100';
};

export const getDealStageColor = (stage: string): string => {
  const stageColors: Record<string, string> = {
    'Prospecting': 'text-gray-600 bg-gray-100',
    'Qualification': 'text-blue-600 bg-blue-100',
    'Proposal': 'text-purple-600 bg-purple-100',
    'Negotiation': 'text-orange-600 bg-orange-100',
    'Closed Won': 'text-green-600 bg-green-100',
    'Closed Lost': 'text-red-600 bg-red-100'
  };
  
  return stageColors[stage] || 'text-gray-600 bg-gray-100';
};

export const calculateDaysUntilClose = (closeDate: Date): number => {
  const today = new Date();
  const diffTime = closeDate.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};