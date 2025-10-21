// Productivity Tools Integration Module for Call Companion MVP
// Handles Notion, Asana, and other productivity platform integrations

export interface ProductivityIntegration {
  provider: 'notion' | 'asana' | 'trello' | 'monday' | 'clickup';
  accessToken: string;
  refreshToken?: string;
  expiresAt: Date;
  userId: string;
  workspaceId?: string;
  teamId?: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  assignee?: string;
  assigneeEmail?: string;
  dueDate?: Date;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'not_started' | 'in_progress' | 'completed' | 'blocked';
  tags?: string[];
  projectId?: string;
  projectName?: string;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
  estimatedHours?: number;
  actualHours?: number;
  dependencies?: string[];
  attachments?: TaskAttachment[];
}

export interface TaskAttachment {
  id: string;
  name: string;
  url: string;
  type: 'file' | 'link' | 'image' | 'document';
  size?: number;
  uploadedAt: Date;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  status: 'active' | 'on_hold' | 'completed' | 'archived';
  owner?: string;
  members: ProjectMember[];
  startDate?: Date;
  endDate?: Date;
  progress: number; // 0-100
  tasksCount: number;
  completedTasksCount: number;
  color?: string;
  tags?: string[];
}

export interface ProjectMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  joinedAt: Date;
}

export interface NotionPage {
  id: string;
  title: string;
  url: string;
  parentId?: string;
  parentType?: 'database' | 'page' | 'workspace';
  createdAt: Date;
  updatedAt: Date;
  properties?: Record<string, any>;
  content?: NotionBlock[];
}

export interface NotionBlock {
  id: string;
  type: 'paragraph' | 'heading_1' | 'heading_2' | 'heading_3' | 'bulleted_list_item' | 'numbered_list_item' | 'to_do' | 'toggle' | 'code' | 'quote';
  content: string;
  children?: NotionBlock[];
}

export interface MeetingSync {
  meetingId: string;
  meetingTitle: string;
  meetingDate: Date;
  participants: string[];
  tasks: Task[];
  notionPages?: NotionPage[];
  syncedAt: Date;
  syncStatus: 'pending' | 'syncing' | 'completed' | 'failed';
  errors?: string[];
}

class ProductivityToolsService {
  private integrations: Map<string, ProductivityIntegration> = new Map();
  private syncQueue: MeetingSync[] = [];

  // Notion Integration
  async connectNotion(accessToken: string): Promise<ProductivityIntegration> {
    try {
      const integration: ProductivityIntegration = {
        provider: 'notion',
        accessToken,
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year (Notion tokens don't expire)
        userId: 'notion_user_123',
        workspaceId: 'workspace_456'
      };

      this.integrations.set('notion', integration);
      return integration;
    } catch (error) {
      throw new Error(`Failed to connect Notion: ${error}`);
    }
  }

  // Asana Integration
  async connectAsana(accessToken: string): Promise<ProductivityIntegration> {
    try {
      const integration: ProductivityIntegration = {
        provider: 'asana',
        accessToken,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
        userId: 'asana_user_789',
        workspaceId: 'asana_workspace_101'
      };

      this.integrations.set('asana', integration);
      return integration;
    } catch (error) {
      throw new Error(`Failed to connect Asana: ${error}`);
    }
  }

  // Create task in productivity tool
  async createTask(
    provider: 'notion' | 'asana' | 'trello' | 'monday' | 'clickup',
    task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<Task> {
    const integration = this.integrations.get(provider);
    if (!integration) {
      throw new Error(`${provider} not connected`);
    }

    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Simulate API call to create task
    console.log(`Creating task in ${provider}:`, newTask);

    return newTask;
  }

  // Update task
  async updateTask(
    provider: 'notion' | 'asana' | 'trello' | 'monday' | 'clickup',
    taskId: string,
    updates: Partial<Task>
  ): Promise<Task> {
    const integration = this.integrations.get(provider);
    if (!integration) {
      throw new Error(`${provider} not connected`);
    }

    // Mock updated task
    const updatedTask: Task = {
      id: taskId,
      title: updates.title || 'Updated Task',
      description: updates.description,
      assignee: updates.assignee,
      assigneeEmail: updates.assigneeEmail,
      dueDate: updates.dueDate,
      priority: updates.priority || 'medium',
      status: updates.status || 'in_progress',
      tags: updates.tags,
      projectId: updates.projectId,
      projectName: updates.projectName,
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      updatedAt: new Date(),
      completedAt: updates.completedAt,
      estimatedHours: updates.estimatedHours,
      actualHours: updates.actualHours,
      dependencies: updates.dependencies,
      attachments: updates.attachments
    };

    console.log(`Updating task in ${provider}:`, updatedTask);
    return updatedTask;
  }

  // Get tasks from productivity tool
  async getTasks(
    provider: 'notion' | 'asana' | 'trello' | 'monday' | 'clickup',
    filters?: {
      assignee?: string;
      project?: string;
      status?: string;
      dueDate?: Date;
    }
  ): Promise<Task[]> {
    const integration = this.integrations.get(provider);
    if (!integration) {
      throw new Error(`${provider} not connected`);
    }

    // Mock tasks data
    const mockTasks: Task[] = [
      {
        id: 'task-1',
        title: 'Review Q4 Marketing Strategy',
        description: 'Analyze performance metrics and prepare recommendations for next quarter',
        assignee: 'Sarah Johnson',
        assigneeEmail: 'sarah@company.com',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
        priority: 'high',
        status: 'in_progress',
        tags: ['marketing', 'strategy', 'q4'],
        projectId: 'project-1',
        projectName: 'Marketing Planning',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
        estimatedHours: 8,
        actualHours: 5,
        attachments: [
          {
            id: 'att-1',
            name: 'Q3_Performance_Report.pdf',
            url: 'https://files.company.com/reports/q3-performance.pdf',
            type: 'document',
            size: 2048576, // 2MB
            uploadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
          }
        ]
      },
      {
        id: 'task-2',
        title: 'Implement User Authentication',
        description: 'Add OAuth integration and user session management',
        assignee: 'Mike Chen',
        assigneeEmail: 'mike@company.com',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        priority: 'urgent',
        status: 'in_progress',
        tags: ['development', 'authentication', 'security'],
        projectId: 'project-2',
        projectName: 'Platform Development',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
        updatedAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        estimatedHours: 16,
        actualHours: 12,
        dependencies: ['task-3']
      },
      {
        id: 'task-3',
        title: 'Database Schema Design',
        description: 'Design and implement user and session tables',
        assignee: 'Lisa Rodriguez',
        assigneeEmail: 'lisa@company.com',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
        priority: 'high',
        status: 'completed',
        tags: ['database', 'design', 'backend'],
        projectId: 'project-2',
        projectName: 'Platform Development',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
        updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        estimatedHours: 6,
        actualHours: 8
      }
    ];

    // Apply filters if provided
    let filteredTasks = mockTasks;
    if (filters) {
      if (filters.assignee) {
        filteredTasks = filteredTasks.filter(task => task.assignee?.includes(filters.assignee!));
      }
      if (filters.project) {
        filteredTasks = filteredTasks.filter(task => task.projectName?.includes(filters.project!));
      }
      if (filters.status) {
        filteredTasks = filteredTasks.filter(task => task.status === filters.status);
      }
      if (filters.dueDate) {
        filteredTasks = filteredTasks.filter(task => 
          task.dueDate && task.dueDate <= filters.dueDate!
        );
      }
    }

    return filteredTasks;
  }

  // Get projects
  async getProjects(
    provider: 'notion' | 'asana' | 'trello' | 'monday' | 'clickup'
  ): Promise<Project[]> {
    const integration = this.integrations.get(provider);
    if (!integration) {
      throw new Error(`${provider} not connected`);
    }

    // Mock projects data
    const mockProjects: Project[] = [
      {
        id: 'project-1',
        name: 'Marketing Planning',
        description: 'Q4 marketing strategy and campaign planning',
        status: 'active',
        owner: 'Sarah Johnson',
        members: [
          {
            id: 'member-1',
            name: 'Sarah Johnson',
            email: 'sarah@company.com',
            role: 'owner',
            joinedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
          },
          {
            id: 'member-2',
            name: 'Tom Wilson',
            email: 'tom@company.com',
            role: 'member',
            joinedAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000)
          }
        ],
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        progress: 65,
        tasksCount: 12,
        completedTasksCount: 8,
        color: '#3B82F6',
        tags: ['marketing', 'strategy', 'q4']
      },
      {
        id: 'project-2',
        name: 'Platform Development',
        description: 'Core platform features and infrastructure',
        status: 'active',
        owner: 'Mike Chen',
        members: [
          {
            id: 'member-3',
            name: 'Mike Chen',
            email: 'mike@company.com',
            role: 'owner',
            joinedAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000)
          },
          {
            id: 'member-4',
            name: 'Lisa Rodriguez',
            email: 'lisa@company.com',
            role: 'admin',
            joinedAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000)
          }
        ],
        startDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
        progress: 40,
        tasksCount: 25,
        completedTasksCount: 10,
        color: '#10B981',
        tags: ['development', 'backend', 'frontend']
      }
    ];

    return mockProjects;
  }

  // Create Notion page
  async createNotionPage(
    title: string,
    content: NotionBlock[],
    parentId?: string
  ): Promise<NotionPage> {
    const integration = this.integrations.get('notion');
    if (!integration) {
      throw new Error('Notion not connected');
    }

    const page: NotionPage = {
      id: `page-${Date.now()}`,
      title,
      url: `https://notion.so/page-${Date.now()}`,
      parentId,
      parentType: parentId ? 'page' : 'workspace',
      createdAt: new Date(),
      updatedAt: new Date(),
      content
    };

    console.log('Creating Notion page:', page);
    return page;
  }

  // Sync meeting outcomes to productivity tools
  async syncMeetingOutcomes(
    meetingId: string,
    meetingTitle: string,
    participants: string[],
    actionItems: Array<{
      task: string;
      assignee: string;
      dueDate?: Date;
      priority?: 'low' | 'medium' | 'high' | 'urgent';
    }>,
    notes?: string
  ): Promise<MeetingSync> {
    const sync: MeetingSync = {
      meetingId,
      meetingTitle,
      meetingDate: new Date(),
      participants,
      tasks: [],
      syncedAt: new Date(),
      syncStatus: 'pending'
    };

    try {
      sync.syncStatus = 'syncing';

      // Create tasks in connected productivity tools
      for (const item of actionItems) {
        for (const [provider] of this.integrations) {
          if (provider === 'notion' || provider === 'asana') {
            const task = await this.createTask(provider as any, {
              title: item.task,
              assignee: item.assignee,
              dueDate: item.dueDate,
              priority: item.priority || 'medium',
              status: 'not_started',
              tags: ['meeting-action', meetingId],
              description: `Action item from meeting: ${meetingTitle}`
            });
            sync.tasks.push(task);
          }
        }
      }

      // Create Notion page if connected
      if (this.integrations.has('notion') && notes) {
        const notionBlocks: NotionBlock[] = [
          {
            id: 'block-1',
            type: 'heading_1',
            content: `Meeting Notes: ${meetingTitle}`
          },
          {
            id: 'block-2',
            type: 'paragraph',
            content: `Date: ${new Date().toLocaleDateString()}`
          },
          {
            id: 'block-3',
            type: 'paragraph',
            content: `Participants: ${participants.join(', ')}`
          },
          {
            id: 'block-4',
            type: 'heading_2',
            content: 'Meeting Notes'
          },
          {
            id: 'block-5',
            type: 'paragraph',
            content: notes
          },
          {
            id: 'block-6',
            type: 'heading_2',
            content: 'Action Items'
          },
          ...actionItems.map((item, index) => ({
            id: `block-action-${index}`,
            type: 'to_do' as const,
            content: `${item.task} (Assigned to: ${item.assignee}${item.dueDate ? `, Due: ${item.dueDate.toLocaleDateString()}` : ''})`
          }))
        ];

        const page = await this.createNotionPage(
          `Meeting Notes: ${meetingTitle}`,
          notionBlocks
        );
        sync.notionPages = [page];
      }

      sync.syncStatus = 'completed';
    } catch (error) {
      sync.syncStatus = 'failed';
      sync.errors = [error instanceof Error ? error.message : 'Unknown error'];
    }

    this.syncQueue.push(sync);
    return sync;
  }

  // Get sync history
  getSyncHistory(): MeetingSync[] {
    return this.syncQueue.slice().reverse(); // Most recent first
  }

  // Retry failed sync
  async retrySyncMeeting(syncId: string): Promise<MeetingSync> {
    const sync = this.syncQueue.find(s => s.meetingId === syncId);
    if (!sync) {
      throw new Error('Sync not found');
    }

    if (sync.syncStatus !== 'failed') {
      throw new Error('Only failed syncs can be retried');
    }

    // Reset sync status and retry
    sync.syncStatus = 'pending';
    sync.errors = [];
    sync.syncedAt = new Date();

    // Simulate retry logic here
    // In a real implementation, you would re-run the sync process

    return sync;
  }

  // Check integration status
  isConnected(provider: 'notion' | 'asana' | 'trello' | 'monday' | 'clickup'): boolean {
    const integration = this.integrations.get(provider);
    return integration !== undefined && integration.expiresAt > new Date();
  }

  // Get connected integrations
  getConnectedIntegrations(): ProductivityIntegration[] {
    return Array.from(this.integrations.values()).filter(
      integration => integration.expiresAt > new Date()
    );
  }

  // Disconnect integration
  async disconnectIntegration(provider: 'notion' | 'asana' | 'trello' | 'monday' | 'clickup'): Promise<void> {
    this.integrations.delete(provider);
  }

  // Get task statistics
  async getTaskStatistics(
    provider: 'notion' | 'asana' | 'trello' | 'monday' | 'clickup'
  ): Promise<{
    total: number;
    completed: number;
    inProgress: number;
    overdue: number;
    completionRate: number;
  }> {
    const tasks = await this.getTasks(provider);
    const now = new Date();
    
    const total = tasks.length;
    const completed = tasks.filter(task => task.status === 'completed').length;
    const inProgress = tasks.filter(task => task.status === 'in_progress').length;
    const overdue = tasks.filter(task => 
      task.dueDate && task.dueDate < now && task.status !== 'completed'
    ).length;
    const completionRate = total > 0 ? (completed / total) * 100 : 0;

    return {
      total,
      completed,
      inProgress,
      overdue,
      completionRate: Math.round(completionRate)
    };
  }
}

// Export singleton instance
export const productivityToolsService = new ProductivityToolsService();

// Utility functions
export const formatTaskPriority = (priority: Task['priority']): { color: string; label: string } => {
  const priorityMap = {
    low: { color: '#10B981', label: 'Low' },
    medium: { color: '#F59E0B', label: 'Medium' },
    high: { color: '#EF4444', label: 'High' },
    urgent: { color: '#DC2626', label: 'Urgent' }
  };
  return priorityMap[priority];
};

export const formatTaskStatus = (status: Task['status']): { color: string; label: string } => {
  const statusMap = {
    not_started: { color: '#6B7280', label: 'Not Started' },
    in_progress: { color: '#3B82F6', label: 'In Progress' },
    completed: { color: '#10B981', label: 'Completed' },
    blocked: { color: '#EF4444', label: 'Blocked' }
  };
  return statusMap[status];
};

export const calculateProjectProgress = (project: Project): string => {
  return `${project.completedTasksCount}/${project.tasksCount} tasks (${project.progress}%)`;
};

export const isTaskOverdue = (task: Task): boolean => {
  return task.dueDate !== undefined && 
         task.dueDate < new Date() && 
         task.status !== 'completed';
};

export const getTasksGroupedByStatus = (tasks: Task[]): Record<Task['status'], Task[]> => {
  return tasks.reduce((acc, task) => {
    if (!acc[task.status]) {
      acc[task.status] = [];
    }
    acc[task.status].push(task);
    return acc;
  }, {} as Record<Task['status'], Task[]>);
};

export const formatDueDate = (dueDate: Date): string => {
  const now = new Date();
  const diffTime = dueDate.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) {
    return `${Math.abs(diffDays)} days overdue`;
  } else if (diffDays === 0) {
    return 'Due today';
  } else if (diffDays === 1) {
    return 'Due tomorrow';
  } else if (diffDays <= 7) {
    return `Due in ${diffDays} days`;
  } else {
    return dueDate.toLocaleDateString();
  }
};