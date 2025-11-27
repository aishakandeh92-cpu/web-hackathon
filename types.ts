export enum View {
  HOME = 'HOME',
  JOBS = 'JOBS',
  COMMUNITY = 'COMMUNITY',
  RESOURCES = 'RESOURCES',
  LEARN = 'LEARN'
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  tags: string[];
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'document' | 'guide';
  url?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}