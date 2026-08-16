// Service layer — clean abstractions so real backends and AI APIs can be connected later.
import { Entrepreneur, SponsorProfile } from '../types';

export interface CoachMessage {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  time: string;
}

// ---- AI Coach Service ----
// Swap mockCoachReply with a real AI provider call later.
// NEVER place API keys in frontend code — the real provider should be called from a backend.

const coachResponses: { keywords: string[]; reply: string }[] = [
  {
    keywords: ['customer', 'target', 'who'],
    reply: "Let's work through it together. Think about who experiences the problem your business solves most often... Who is most frustrated by this problem today? What do they currently do about it? That person is your first customer.",
  },
  {
    keywords: ['price', 'pricing', 'cost', 'charge'],
    reply: "Pricing starts with your costs. List everything it costs you to deliver once — materials, transport, your time. Then add a healthy margin. Benchmark against others in your area, then test your price with 5–10 real customers and adjust.",
  },
  {
    keywords: ['money', 'funding', 'finance', 'cash'],
    reply: "For funding, be precise. Sponsors trust exact numbers. Break down exactly what you need — equipment, stock, marketing, transport, buffer — and why. Use your Business Plan Funding section and align your ask to the sponsor's support range.",
  },
  {
    keywords: ['marketing', 'customers how', 'get customers'],
    reply: "Start where your customers already are. WhatsApp, Instagram, and community groups are powerful for local businesses. Post your service, share your story and real photos, ask happy customers for reviews, and follow up every enquiry fast.",
  },
  {
    keywords: ['idea', 'business idea', 'start'],
    reply: "A strong business idea solves a real problem for a specific person. Try this: name the problem, name who has it, and explain how your business solves it better than what they do today. That's the foundation of your whole plan.",
  },
  {
    keywords: ['business plan', 'business model', 'revenue'],
    reply: "Your business model is simple: value (what you give people) and revenue (how you get paid). Describe exactly how money flows in, at what price, how often, and from whom. Keep it simple enough to explain to a stranger in two sentences.",
  },
  {
    keywords: ['pitch', 'present', 'investor', 'sponsor'],
    reply: "For your pitch: open with the problem, then your solution, customers, how you make money, traction to date, and what you need. Practise out loud and record it. Confidence comes from preparation.",
  },
  {
    keywords: ['grow', 'growth', 'scale'],
    reply: "Growth starts when your current service is reliable and repeatable. Before you expand, make sure your delivery is consistent. Then add small steps: a second route, a package upsell, a referral bonus, or a corporate client.",
  },
  {
    keywords: ['team', 'hire', 'staff', 'job'],
    reply: "Your first hires should be people who care and can learn fast. Start with 1–2 people you trust, train them properly, and write down simple procedures so quality stays consistent while you grow.",
  },
];

export const aiCoachService = {
  async sendMessage(input: string): Promise<CoachMessage> {
    // Simulate network latency for a more realistic chat feel
    await new Promise(res => setTimeout(res, 900 + Math.random() * 800));
    const text = input.toLowerCase();
    let reply: string;
    if (text.includes('customer') || text.includes('target')) {
      reply = coachResponses[0].reply;
    } else if (text.includes('price') || text.includes('cost') || text.includes('charge')) {
      reply = coachResponses[1].reply;
    } else if (text.includes('money') || text.includes('funding') || text.includes('finance')) {
      reply = coachResponses[2].reply;
    } else if (text.includes('marketing') || text.includes('customer')) {
      reply = coachResponses[3].reply;
    } else if (text.includes('idea') || text.includes('start')) {
      reply = coachResponses[4].reply;
    } else if (text.includes('business plan') || text.includes('business model') || text.includes('revenue')) {
      reply = coachResponses[5].reply;
    } else if (text.includes('pitch') || text.includes('present') || text.includes('sponsor')) {
      reply = coachResponses[6].reply;
    } else if (text.includes('grow') || text.includes('scale')) {
      reply = coachResponses[7].reply;
    } else if (text.includes('team') || text.includes('hire') || text.includes('staff')) {
      reply = coachResponses[8].reply;
    } else {
      reply = "Great question. Let's break it down step by step. Tell me a little more about the specific challenge you're working through — is it about your customers, your money, your marketing, or your plan? I'm here to help you think it through.";
    }
    return {
      id: `c-${Date.now()}`,
      sender: 'coach',
      text: reply,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  },

  getSuggestedQuestions(): string[] {
    return [
      "I don't know who my target customers are.",
      "How should I price my product or service?",
      "How do I get more customers?",
      "What should I include in my business plan?",
      "How do I prepare my pitch for a sponsor?",
    ];
  },
};

// ---- Matching Service ----
// Weighted algorithm: Industry 20% | Location 20% | Age 10% | Stage 15% | Funding 15% | Equipment 10% | Mentorship 10%

export const matchingService = {
  calculate(entrepreneur: Entrepreneur, sponsorProfile: SponsorProfile): { score: number; reasons: string[] } {
    let score = 0;
    const reasons: string[] = [];

    if (sponsorProfile.industries.includes(entrepreneur.industry)) {
      score += 20;
      reasons.push('Industry match');
    }

    const entProvince = entrepreneur.location.split(', ')[1] || entrepreneur.location;
    if (sponsorProfile.locations.some(l => entProvince.includes(l.split(' ')[0]) || entrepreneur.location.includes(l.split(' ')[0]))) {
      score += 20;
      reasons.push('Location match');
    }

    if (entrepreneur.age >= sponsorProfile.ageRange[0] && entrepreneur.age <= sponsorProfile.ageRange[1]) {
      score += 10;
      reasons.push('Age match');
    }

    if (sponsorProfile.businessStages.includes(entrepreneur.stage)) {
      score += 15;
      reasons.push('Stage match');
    }

    if (entrepreneur.supportNeeded.includes('Funding') && sponsorProfile.supportOffered.includes('Funding')) {
      score += 15;
      reasons.push('Funding match');
    }
    if (entrepreneur.supportNeeded.includes('Equipment') && sponsorProfile.supportOffered.includes('Equipment')) {
      score += 10;
      reasons.push('Equipment match');
    }
    if (entrepreneur.supportNeeded.includes('Mentorship') && sponsorProfile.supportOffered.includes('Mentorship')) {
      score += 10;
      reasons.push('Mentorship match');
    }

    return { score, reasons };
  },
};
