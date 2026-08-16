import { Entrepreneur, SponsorProfile, SupportType, BusinessStage, User } from '../types';

// Demo users are now seed data — real users register through the app and are persisted in localStorage.
export const demoUsers: User[] = [
  { id: 'u-entrepreneur', role: 'entrepreneur', email: 'zandile@sakhisane.co.za', name: 'Zandile M.' },
  { id: 'u-sponsor', role: 'sponsor', email: 'hello@wibaccelerator.co.za', name: 'Women in Business Accelerator' },
];

export const entrepreneurs: Entrepreneur[] = [
  {
    id: 'e-zandile',
    userId: 'u-entrepreneur',
    name: 'Zandile M.',
    age: 23,
    location: 'Khayelitsha, Western Cape',
    gender: 'Female',
    businessName: 'Mobile Car Wash',
    businessIdea: 'On-demand eco-friendly mobile car wash and detailing service for homes and offices in Khayelitsha and Cape Town.',
    industry: 'Services',
    stage: 'Early Stage',
    supportNeeded: ['Funding', 'Equipment', 'Mentorship'],
    fundingNeeded: 'R50,000',
    shortDescription: 'A mobile eco-friendly car wash and detailing business bringing professional car care directly to customers across Khayelitsha and greater Cape Town.',
    avatar: 'ZM',
    gradient: 'linear-gradient(135deg, #7C3AED, #DB2777)',
    sponsorReady: true,
    learningComplete: true,
    businessPlanComplete: true,
    profileComplete: true,
    privacy: {
      showBusinessDescription: true,
      showFundingRequirements: true,
      showEquipmentRequirements: true,
      showMentorshipRequirements: true,
      shareDetailedBusinessPlan: false,
    },
    bio: 'I started this business because people in my community spend hours travelling to car washes. I want to bring quality car care directly to them, and create jobs for young people in Khayelitsha.',
  },
  {
    id: 'e-amahle',
    userId: 'u-amahle',
    name: 'Amahle N.',
    age: 27,
    location: 'Gugulethu, Western Cape',
    gender: 'Female',
    businessName: 'Township Bakery',
    businessIdea: 'A modern township bakery specialising in freshly baked bread, vetkoek, muffins and custom celebration cakes.',
    industry: 'Food',
    stage: 'Early Stage',
    supportNeeded: ['Funding', 'Equipment'],
    fundingNeeded: 'R75,000',
    shortDescription: 'A community bakery offering freshly baked goods, custom celebration cakes and affordable daily treats made with love in Gugulethu.',
    avatar: 'AN',
    gradient: 'linear-gradient(135deg, #F59E0B, #DC2626)',
    sponsorReady: true,
    learningComplete: true,
    businessPlanComplete: true,
    profileComplete: true,
    privacy: {
      showBusinessDescription: true,
      showFundingRequirements: true,
      showEquipmentRequirements: true,
      showMentorshipRequirements: true,
      shareDetailedBusinessPlan: false,
    },
    bio: 'Baking has been my passion since I was young. My grandmother taught me, and now I want to build a business that feeds and employs my community.',
  },
  {
    id: 'e-naledi',
    userId: 'u-naledi',
    name: 'Naledi K.',
    age: 31,
    location: 'Soweto, Gauteng',
    gender: 'Female',
    businessName: 'Digital Design Studio',
    businessIdea: 'A digital design studio creating brands, websites and social media content for small African businesses.',
    industry: 'Design',
    stage: 'Growing',
    supportNeeded: ['Mentorship'],
    fundingNeeded: 'R30,000',
    shortDescription: 'A creative tech design studio helping African small businesses look world-class online.',
    avatar: 'NK',
    gradient: 'linear-gradient(135deg, #0EA5E9, #8B5CF6)',
    sponsorReady: true,
    learningComplete: true,
    businessPlanComplete: true,
    profileComplete: true,
    privacy: {
      showBusinessDescription: true,
      showFundingRequirements: true,
      showEquipmentRequirements: true,
      showMentorshipRequirements: true,
      shareDetailedBusinessPlan: false,
    },
    bio: 'I am a visual designer who believes every African business deserves world-class design. My studio creates identity systems, websites and campaigns that help brands stand out.',
  },
];

export const sponsor: SponsorProfile = {
  id: 's-wib',
  userId: 'u-sponsor',
  name: 'Women in Business Accelerator',
  organisationType: 'Accelerator / NGO',
  location: 'Cape Town, Western Cape',
  description: 'We support ambitious young women entrepreneurs in South Africa with funding, equipment and mentorship to build sustainable businesses that create jobs.',
  industries: ['Services', 'Food', 'Retail', 'Technology', 'Design', 'Beauty', 'Textiles', 'Manufacturing', 'Agriculture'],
  locations: ['Western Cape', 'Gauteng', 'KwaZulu-Natal'],
  ageRange: [18, 34],
  businessStages: ['Idea', 'Early Stage', 'Growing'],
  fundingRange: 'R25,000 – R150,000',
  supportOffered: ['Funding', 'Equipment', 'Mentorship'],
  avatar: 'WB',
  gradient: 'linear-gradient(135deg, #0F766E, #7C3AED)',
  founded: '2018',
  focus: 'Women entrepreneurs in underserved communities',
};

// ---- Registered users (persisted in localStorage) ----
const STORAGE_KEYS = {
  registeredEntrepreneurs: 'sakhisane.registeredEntrepreneurs',
  registeredSponsors: 'sakhisane.registeredSponsors',
};

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'entrepreneur' | 'sponsor';
  createdAt: string;
}

export interface RegisteredSponsor {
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
  email: string;
}

export function loadRegisteredUsers(): RegisteredUser[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.registeredEntrepreneurs);
    const sponsors = localStorage.getItem(STORAGE_KEYS.registeredSponsors);
    const ents: RegisteredUser[] = raw ? JSON.parse(raw) : [];
    const sps: RegisteredUser[] = sponsors ? JSON.parse(sponsors) : [];
    return [...ents, ...sps];
  } catch {
    return [];
  }
}

export function saveRegisteredUser(user: RegisteredUser) {
  const all = loadRegisteredUsers();
  // Avoid duplicates
  const filtered = all.filter(u => u.email.toLowerCase() !== user.email.toLowerCase());
  filtered.push(user);
  if (user.role === 'entrepreneur') {
    const ents = filtered.filter(u => u.role === 'entrepreneur');
    localStorage.setItem(STORAGE_KEYS.registeredEntrepreneurs, JSON.stringify(ents));
  } else {
    const sps = filtered.filter(u => u.role === 'sponsor');
    localStorage.setItem(STORAGE_KEYS.registeredSponsors, JSON.stringify(sps));
  }
}

export function loadRegisteredEntrepreneurs(): Entrepreneur[] {
  try {
    const raw = localStorage.getItem('sakhisane.registeredEntrepreneurProfiles');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveRegisteredEntrepreneurProfile(profile: Entrepreneur) {
  const existing = loadRegisteredEntrepreneurs().filter(e => e.userId !== profile.userId);
  localStorage.setItem('sakhisane.registeredEntrepreneurProfiles', JSON.stringify([...existing, profile]));
}

export function loadRegisteredSponsorProfiles(): SponsorProfile[] {
  try {
    const raw = localStorage.getItem('sakhisane.registeredSponsorProfiles');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveRegisteredSponsorProfile(profile: SponsorProfile) {
  const existing = loadRegisteredSponsorProfiles().filter(s => s.userId !== profile.userId);
  localStorage.setItem('sakhisane.registeredSponsorProfiles', JSON.stringify([...existing, profile]));
}