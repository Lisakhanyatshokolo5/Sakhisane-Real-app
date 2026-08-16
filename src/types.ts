export type Role = 'entrepreneur' | 'sponsor'
export type Industry =
  | 'Services'
  | 'Food'
  | 'Retail'
  | 'Technology'
  | 'Design'
  | 'Beauty'
  | 'Textiles'
  | 'Manufacturing'
  | 'Agriculture'
  | 'Other';

export type BusinessStage = 'Idea' | 'Early Stage' | 'Growing' | 'Established';
export type SupportType = 'Funding' | 'Equipment' | 'Mentorship';
export type ConnectionStatus = 'pending' | 'accepted' | 'declined';

export interface User {
  id: string;
  role: Role;
  email: string;
  name: string;
}

export interface Entrepreneur {
  id: string;
  userId: string;
  name: string;
  age: number;
  location: string;
  gender: string;
  businessName: string;
  businessIdea: string;
  industry: string;
  stage: BusinessStage;
  supportNeeded: SupportType[];
  fundingNeeded: string;
  shortDescription: string;
  avatar: string;
  gradient: string;
  sponsorReady: boolean;
  learningComplete: boolean;
  businessPlanComplete: boolean;
  profileComplete: boolean;
  privacy: PrivacySettings;
  bio: string;
}

export interface PrivacySettings {
  showBusinessDescription: boolean;
  showFundingRequirements: boolean;
  showEquipmentRequirements: boolean;
  showMentorshipRequirements: boolean;
  shareDetailedBusinessPlan: boolean;
}

export interface SponsorProfile {
  id: string;
  userId: string;
  name: string;
  organisationType: string;
  location: string;
  description: string;
  industries: string[];
  locations: string[];
  ageRange: [number, number];
  businessStages: BusinessStage[];
  fundingRange: string;
  supportOffered: SupportType[];
  avatar: string;
  gradient: string;
  founded: string;
  focus: string;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  keyTakeaway: string;
  duration?: string;
}

export interface Course {
  id: string;
  category: string;
  title: string;
  description: string;
  duration: string;
  lessons: Lesson[];
}

export interface BusinessPlanSection {
  id: string;
  title: string;
  question: string;
  explanation: string;
  placeholder: string;
  completed: boolean;
  answer?: string;
}

export interface BusinessPlan {
  entrepreneurId: string;
  sections: BusinessPlanSection[];
}

export interface MatchResult {
  entrepreneurId: string;
  sponsorId: string;
  score: number;
  reasons: string[];
}

export interface Connection {
  id: string;
  entrepreneurId: string;
  sponsorId: string;
  initiator: Role;
  status: ConnectionStatus;
  date: string;
}

export interface Message {
  id: string;
  connectionId: string;
  sender: Role;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  connectionId: string;
  entrepreneurId: string;
  sponsorId: string;
  messages: Message[];
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  icon: string;
  read: boolean;
  date: string;
  targetRole: Role;
  entrepreneurId?: string;
  connectionId?: string;
  type?: 'NEW_MATCH' | 'CONNECTION_REQUEST' | 'CONNECTION_ACCEPTED' | 'CONNECTION_DECLINED' | 'NEW_MESSAGE' | 'LEARNING_COMPLETE' | 'SPONSOR_READY';
}
