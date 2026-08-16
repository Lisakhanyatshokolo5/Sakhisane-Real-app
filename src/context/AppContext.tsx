import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Role, User, Entrepreneur, SponsorProfile, Course, BusinessPlan, Connection, Conversation, AppNotification, Message, PrivacySettings } from '../types';
import { demoUsers, entrepreneurs, sponsor, RegisteredUser, loadRegisteredUsers, loadRegisteredEntrepreneurs, saveRegisteredEntrepreneurProfile, loadRegisteredSponsorProfiles, saveRegisteredSponsorProfile } from '../data/users';
import { courses as allCourses } from '../data/courses';
import { businessPlan as initialBusinessPlan } from '../data/businessPlan';
import { connections as initialConnections, conversations as initialConversations, notifications as initialNotifications } from '../data/connections';

interface AppContextValue {
  role: Role;
  user: User;
  entrepreneur: Entrepreneur;
  sponsorProfile: SponsorProfile;
  courses: Course[];
  businessPlan: BusinessPlan;
  connections: Connection[];
  conversations: typeof initialConversations;
  notifications: AppNotification[];
  learningProgress: Record<string, boolean>;
  courseProgress: { [courseId: string]: number };
  currentUser: RegisteredUser | null;
  setRole: (role: Role) => void;
  loginAs: (role: Role) => void;
  logout: () => void;
  setCurrentUser: (user: RegisteredUser) => void;
  registerEntrepreneur: (data: Partial<Entrepreneur>) => void;
  registerSponsor: (data: Partial<SponsorProfile>) => void;
  updateEntrepreneur: (data: Partial<Entrepreneur>) => void;
  updatePrivacy: (privacy: PrivacySettings) => void;
  markLessonComplete: (courseId: string, lessonId: string) => void;
  getCourseProgress: (courseId: string) => number;
  saveBusinessPlanSection: (sectionId: string, answer: string) => void;
  isSponsorReady: () => boolean;
  requestConnection: (entrepreneurId: string, sponsorId: string) => void;
  respondToConnection: (connectionId: string, accept: boolean) => void;
  sendMessage: (connectionId: string, text: string) => void;
  markNotificationsRead: () => void;
  getUnreadNotifications: () => number;
  getUnreadMessages: () => number;
  getActiveConnections: () => Connection[];
  getPendingConnections: () => Connection[];
  getMatchScore: (entrepreneurId: string, sponsorId: string) => number;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

// ---- localStorage helpers ----
const LS_KEYS = {
  role: 'sakhisane.role',
  entrepreneur: 'sakhisane.entrepreneur',
  businessPlan: 'sakhisane.businessPlan',
  learningProgress: 'sakhisane.learningProgress',
  connections: 'sakhisane.connections',
  conversations: 'sakhisane.conversations',
  notifications: 'sakhisane.notifications',
  currentUser: 'sakhisane.currentUser',
  sponsor: 'sakhisane.sponsor',
};

function loadLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveLS(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>(() => loadLS<Role>(LS_KEYS.role, 'entrepreneur'));
  const [currentUser, setCurrentUserState] = useState<RegisteredUser | null>(() => loadLS<RegisteredUser | null>(LS_KEYS.currentUser, null));

  // Load entrepreneur — use registered profile if current user registered, else seed
  const [entrepreneur, setEntrepreneur] = useState<Entrepreneur>(() => {
    const saved = loadLS<Entrepreneur | null>(LS_KEYS.entrepreneur, null);
    if (saved) return saved;
    const current = loadLS<RegisteredUser | null>(LS_KEYS.currentUser, null);
    if (current?.role === 'entrepreneur') {
      const registered = loadRegisteredEntrepreneurs().find(e => e.userId === current.id);
      if (registered) return registered;
    }
    return entrepreneurs[0];
  });

  const [sponsorProfile, setSponsorProfile] = useState<SponsorProfile>(() => {
    const saved = loadLS<SponsorProfile | null>(LS_KEYS.sponsor, null);
    if (saved) return saved;
    const current = loadLS<RegisteredUser | null>(LS_KEYS.currentUser, null);
    if (current?.role === 'sponsor') {
      const registered = loadRegisteredSponsorProfiles().find(s => s.userId === current.id);
      if (registered) return registered;
    }
    return sponsor;
  });

  const [businessPlanState, setBusinessPlanState] = useState<BusinessPlan>(() => loadLS<BusinessPlan>(LS_KEYS.businessPlan, initialBusinessPlan));
  const [learningProgress, setLearningProgress] = useState<Record<string, boolean>>(() => {
    const saved = loadLS<Record<string, boolean> | null>(LS_KEYS.learningProgress, null);
    if (saved) return saved;
    const initial: Record<string, boolean> = {};
    allCourses.forEach(course => {
      course.lessons.forEach(lesson => {
        initial[lesson.id] = true;
      });
    });
    return initial;
  });
  const [connections, setConnections] = useState<Connection[]>(() => loadLS<Connection[]>(LS_KEYS.connections, initialConnections));
  const [conversations, setConversations] = useState(() => loadLS(LS_KEYS.conversations, initialConversations));
  const [notifications, setNotifications] = useState<AppNotification[]>(() => loadLS<AppNotification[]>(LS_KEYS.notifications, initialNotifications));

  const user: User = currentUser
    ? { id: currentUser.id, role, email: currentUser.email, name: currentUser.name }
    : role === 'entrepreneur' ? demoUsers[0] : demoUsers[1];

  const setRole = useCallback((r: Role) => {
    setRoleState(r);
    saveLS(LS_KEYS.role, r);
  }, []);

  const loginAs = useCallback((r: Role) => {
    setRoleState(r);
    saveLS(LS_KEYS.role, r);
  }, []);

  const logout = useCallback(() => {
    setRoleState('entrepreneur');
    setCurrentUserState(null);
    saveLS(LS_KEYS.role, 'entrepreneur');
    localStorage.removeItem(LS_KEYS.currentUser);
  }, []);

  const setCurrentUser = useCallback((user: RegisteredUser) => {
    setCurrentUserState(user);
    saveLS(LS_KEYS.currentUser, user);
  }, []);

  const registerEntrepreneur = useCallback((data: Partial<Entrepreneur>) => {
    setEntrepreneur(prev => {
      const updated = { ...prev, ...data, privacy: prev.privacy };
      saveLS(LS_KEYS.entrepreneur, updated);
      if (currentUser) {
        saveRegisteredEntrepreneurProfile({ ...updated, userId: currentUser.id });
      }
      return updated;
    });
  }, [currentUser]);

  const registerSponsor = useCallback((data: Partial<SponsorProfile>) => {
    setSponsorProfile(prev => {
      const updated = { ...prev, ...data };
      saveLS(LS_KEYS.sponsor, updated);
      if (currentUser) {
        saveRegisteredSponsorProfile({ ...updated, userId: currentUser.id });
      }
      return updated;
    });
  }, [currentUser]);

  const updateEntrepreneur = useCallback((data: Partial<Entrepreneur>) => {
    setEntrepreneur(prev => {
      const updated = { ...prev, ...data };
      saveLS(LS_KEYS.entrepreneur, updated);
      if (currentUser) saveRegisteredEntrepreneurProfile({ ...updated, userId: currentUser.id });
      return updated;
    });
  }, [currentUser]);

  const updatePrivacy = useCallback((privacy: PrivacySettings) => {
    setEntrepreneur(prev => {
      const updated = { ...prev, privacy };
      saveLS(LS_KEYS.entrepreneur, updated);
      if (currentUser) saveRegisteredEntrepreneurProfile({ ...updated, userId: currentUser.id });
      return updated;
    });
  }, [currentUser]);

  const markLessonComplete = useCallback((courseId: string, lessonId: string) => {
    setLearningProgress(prev => {
      const next = { ...prev, [lessonId]: true };
      saveLS(LS_KEYS.learningProgress, next);
      return next;
    });
    setNotifications(prev => {
      const length = Object.keys(learningProgress).filter(id => id.startsWith(courseId)).length;
      const total = allCourses.find(c => c.id === courseId)?.lessons.length || 1;
      if ((length + 1) === total && !prev.find(n => n.title === 'Course complete!')) {
        const next = [
          {
            id: 'n-learning',
            title: 'Course complete!',
            body: `You've completed ${allCourses.find(c => c.id === courseId)?.title}. Keep going!`,
            icon: '📚',
            read: false,
            date: 'Today',
            targetRole: 'entrepreneur' as Role,
          },
          ...prev,
        ];
        saveLS(LS_KEYS.notifications, next);
        return next;
      }
      return prev;
    });
  }, [learningProgress]);

  const getCourseProgress = useCallback((courseId: string) => {
    const course = allCourses.find(c => c.id === courseId);
    if (!course) return 0;
    const done = course.lessons.filter(l => learningProgress[l.id]).length;
    return Math.round((done / course.lessons.length) * 100);
  }, [learningProgress]);

  const saveBusinessPlanSection = useCallback((sectionId: string, answer: string) => {
    setBusinessPlanState(prev => {
      const next = {
        ...prev,
        sections: prev.sections.map(s => s.id === sectionId ? { ...s, answer, completed: true } : s),
      };
      saveLS(LS_KEYS.businessPlan, next);
      return next;
    });
  }, []);

  const getMatchScore = useCallback((entrepreneurId: string, sponsorId: string) => {
    const allEnts = [...entrepreneurs, ...loadRegisteredEntrepreneurs()];
    const ent = allEnts.find(e => e.id === entrepreneurId);
    if (!ent) return 0;
    let score = 0;
    if (sponsorProfile.industries.includes(ent.industry)) score += 20;
    const entProvince = ent.location.split(', ')[1] || ent.location;
    if (sponsorProfile.locations.some(l => entProvince.includes(l.split(' ')[0]) || ent.location.includes(l.split(' ')[0]))) score += 20;
    if (ent.age >= sponsorProfile.ageRange[0] && ent.age <= sponsorProfile.ageRange[1]) score += 10;
    if (sponsorProfile.businessStages.includes(ent.stage)) score += 15;
    if (ent.supportNeeded.includes('Funding') && sponsorProfile.supportOffered.includes('Funding')) score += 15;
    if (ent.supportNeeded.includes('Equipment') && sponsorProfile.supportOffered.includes('Equipment')) score += 10;
    if (ent.supportNeeded.includes('Mentorship') && sponsorProfile.supportOffered.includes('Mentorship')) score += 10;
    return score;
  }, [sponsorProfile]);

  const requestConnection = useCallback((entrepreneurId: string, sponsorId: string) => {
    // Prevent duplicate requests
    const existing = connections.find(c => c.entrepreneurId === entrepreneurId && c.sponsorId === sponsorId);
    if (existing) return;

    const newConn: Connection = {
      id: `conn-${Date.now()}`,
      entrepreneurId,
      sponsorId,
      initiator: role,
      status: 'pending',
      date: 'Today',
    };
    setConnections(prev => {
      const next = [...prev, newConn];
      saveLS(LS_KEYS.connections, next);
      return next;
    });
    setConversations(prev => {
      const next = [...prev, { connectionId: newConn.id, entrepreneurId, sponsorId, messages: [] }];
      saveLS(LS_KEYS.conversations, next);
      return next;
    });
    const targetRole: Role = role === 'entrepreneur' ? 'sponsor' : 'entrepreneur';
    const targetName = role === 'entrepreneur' ? entrepreneur.businessName : 'Women in Business Accelerator';
    const title = role === 'entrepreneur' ? 'New connection request' : 'Connection request sent';
    const body = role === 'entrepreneur'
      ? `${targetName} has sent you a connection request.`
      : `${targetName} wants to connect with you.`;
    setNotifications(prev => {
      const next = [
        {
          id: `n-${Date.now()}`,
          title,
          body,
          icon: '🤝',
          read: false,
          date: 'Today',
          targetRole,
          entrepreneurId,
          connectionId: newConn.id,
          type: 'CONNECTION_REQUEST' as const,
        },
        ...prev,
      ];
      saveLS(LS_KEYS.notifications, next);
      return next;
    });
  }, [role, entrepreneur.businessName, connections]);

  const respondToConnection = useCallback((connectionId: string, accept: boolean) => {
    setConnections(prev => {
      const next = prev.map(c => c.id === connectionId ? { ...c, status: accept ? 'accepted' as const : 'declined' as const } : c);
      saveLS(LS_KEYS.connections, next);
      return next;
    });
    const conn = connections.find(c => c.id === connectionId);
    if (conn) {
      const sponsorName = 'Women in Business Accelerator';
      setNotifications(prev => {
        const next = [
          {
            id: `n-${Date.now()}`,
            title: accept ? 'Connection accepted' : 'Connection declined',
            body: `${entrepreneur.name} has ${accept ? 'accepted' : 'declined'} your connection request.`,
            icon: accept ? '✅' : '❌',
            read: false,
            date: 'Today',
            targetRole: 'sponsor' as Role,
            entrepreneurId: conn.entrepreneurId,
            connectionId,
            type: accept ? 'CONNECTION_ACCEPTED' as const : 'CONNECTION_DECLINED' as const,
          },
          ...prev,
        ];
        saveLS(LS_KEYS.notifications, next);
        return next;
      });
      if (accept) {
        setConversations(prev => {
          const existing = prev.find(c => c.connectionId === connectionId);
          if (existing) {
            saveLS(LS_KEYS.conversations, prev);
            return prev;
          }
          const next = [...prev, { connectionId, entrepreneurId: conn?.entrepreneurId || 'e-zandile', sponsorId: conn?.sponsorId || 's-wib', messages: [] }];
          saveLS(LS_KEYS.conversations, next);
          return next;
        });
      }
    }
  }, [connections, entrepreneur.name]);

  const sendMessage = useCallback((connectionId: string, text: string) => {
    const newMsg: Message = {
      id: `m-${Date.now()}`,
      connectionId,
      sender: role,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
    };
    setConversations(prev => {
      const next = prev.map(c => c.connectionId === connectionId ? { ...c, messages: [...c.messages, newMsg] } : c);
      saveLS(LS_KEYS.conversations, next);
      return next;
    });
    const targetRole: Role = role === 'entrepreneur' ? 'sponsor' : 'entrepreneur';
    setNotifications(prev => {
      const next = [
        {
          id: `n-${Date.now()}`,
          title: 'New message',
          body: text.length > 60 ? text.slice(0, 60) + '…' : text,
          icon: '💬',
          read: false,
          date: 'Today',
          targetRole,
          connectionId,
          type: 'NEW_MESSAGE' as const,
        },
        ...prev,
      ];
      saveLS(LS_KEYS.notifications, next);
      return next;
    });
  }, [role]);

  const markNotificationsRead = useCallback(() => {
    setNotifications(prev => {
      const next = prev.map(n => ({ ...n, read: true }));
      saveLS(LS_KEYS.notifications, next);
      return next;
    });
  }, []);

  const getUnreadNotifications = useCallback(() => notifications.filter(n => !n.read && n.targetRole === role).length, [notifications, role]);
  const getUnreadMessages = useCallback(() => {
    const conversationsForRole = conversations.filter(c => {
      const isEntrepreneur = role === 'entrepreneur';
      return isEntrepreneur ? c.entrepreneurId === entrepreneur.id : c.sponsorId === sponsorProfile.id;
    });
    return conversationsForRole.reduce((sum, c) => sum + c.messages.filter(m => m.sender !== role && !m.read).length, 0);
  }, [conversations, role, entrepreneur.id, sponsorProfile.id]);

  const getActiveConnections = useCallback(() => {
    return connections.filter(c => {
      if (role === 'entrepreneur') return c.entrepreneurId === entrepreneur.id && c.status === 'accepted';
      return c.sponsorId === sponsorProfile.id && c.status === 'accepted';
    });
  }, [connections, role, entrepreneur.id, sponsorProfile.id]);

  const getPendingConnections = useCallback(() => {
    return connections.filter(c => {
      if (role === 'entrepreneur') return c.entrepreneurId === entrepreneur.id && c.status === 'pending';
      return c.sponsorId === sponsorProfile.id && c.status === 'pending';
    });
  }, [connections, role, entrepreneur.id, sponsorProfile.id]);

  const isSponsorReady = useCallback(() => {
    const bpComplete = businessPlanState.sections.every(s => s.completed);
    const learningDone = allCourses.every(c => c.lessons.every(l => learningProgress[l.id]));
    return bpComplete && learningDone && entrepreneur.profileComplete;
  }, [businessPlanState, learningProgress, entrepreneur.profileComplete]);

  const value: AppContextValue = {
    role,
    user,
    entrepreneur,
    sponsorProfile,
    courses: allCourses,
    businessPlan: businessPlanState,
    connections,
    conversations,
    notifications,
    learningProgress,
    courseProgress: {},
    currentUser,
    setRole,
    loginAs,
    logout,
    setCurrentUser,
    registerEntrepreneur,
    registerSponsor,
    updateEntrepreneur,
    updatePrivacy,
    markLessonComplete,
    getCourseProgress,
    saveBusinessPlanSection,
    isSponsorReady,
    requestConnection,
    respondToConnection,
    sendMessage,
    markNotificationsRead,
    getUnreadNotifications,
    getUnreadMessages,
    getActiveConnections,
    getPendingConnections,
    getMatchScore,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}