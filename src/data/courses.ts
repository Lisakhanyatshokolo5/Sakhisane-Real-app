import { Course } from '../types';

export const courses: Course[] = [
  {
    id: 'c-starting',
    category: 'Business Basics',
    title: 'Starting Your Business',
    description: 'Understand what it takes to formalise and launch your business in South Africa.',
    duration: '20 min',
    lessons: [
      {
        id: 'c-starting-l1',
        title: 'What it means to start a business',
        content: 'Starting a small business in South Africa means taking the first step from having an idea to creating something real. You register your business with CIPC, open a business bank account, and keep proper records. The most important step is understanding who you serve and what problem you solve.',
        keyTakeaway: 'A business is simply solving a problem for a customer, every day, better than anyone else.',
      },
      {
        id: 'c-starting-l2',
        title: 'Business registration basics',
        content: 'For most small businesses, registering as a sole proprietor or a (Pty) Ltd company is the start. You can register on CIPC for a low fee. You will also need to register with SARS for tax, keep financial records, and understand the basics of invoicing.',
        keyTakeaway: 'Register your business and keep clean financial records from day one.',
      },
    ],
  },
  {
    id: 'c-customers',
    category: 'Business Basics',
    title: 'Understanding Your Customers',
    description: 'Learn who your customers are, what they need and how to serve them better.',
    duration: '25 min',
    lessons: [
      {
        id: 'c-customers-l1',
        title: 'Know who you serve',
        content: 'Your customer is the person with the problem you solve. Be specific. A mobile car wash in Khayelitsha serves different people from a corporate office block. Understand their day, their pain points, what they currently do, and how much they would be willing to pay.',
        keyTakeaway: 'Success happens when you know your customer deeply and serve their real needs.',
      },
      {
        id: 'c-customers-l2',
        title: 'Talk to your customers',
        content: 'The best way to understand your customer is to speak to them. Ask open questions. Understand what they currently do, what frustrates them, and what would make them switch to you.',
        keyTakeaway: 'Customer interviews are the most powerful tool an entrepreneur has.',
      },
    ],
  },
  {
    id: 'c-pricing',
    category: 'Finance',
    title: 'Pricing & Costing',
    description: 'Price your product or service in a way that makes your business profitable.',
    duration: '22 min',
    lessons: [
      {
        id: 'c-pricing-l1',
        title: 'Carding your costs',
        content: 'Every business has direct costs (like water, consumables, packaging) and fixed costs (like transport, marketing, phone). List everything you spend money on. Only when you understand your full cost base can you set a sustainable price.',
        keyTakeaway: 'Know your costs completely before you set your price.',
      },
      {
        id: 'c-pricing-l2',
        title: 'Setting a sustainable price',
        content: 'A simple formula: total cost + your desired profit margin = price. For services, calculate both materials and your time. Price confidently and benchmark against others in your area. Then test with real customers and adjust.',
        keyTakeaway: 'Price = Cost + Profit. Test your price and adjust.',
      },
    ],
  },
  {
    id: 'c-finance',
    category: 'Finance',
    title: 'Financial Planning',
    description: 'Plan your money so your business stays healthy and grows sustainably.',
    duration: '28 min',
    lessons: [
      {
        id: 'c-finance-l1',
        title: 'Your startup costs',
        content: 'Before you start, understand your startup costs: equipment, materials, registration, marketing, transport and a small cash buffer. Write down exactly what you need to start. This helps you request the right funding amount from sponsors.',
        keyTakeaway: 'Know your startup costs inside out before you ask for funding.',
      },
      {
        id: 'c-finance-l2',
        title: 'Simple cash flow planning',
        content: 'Cash flow is money coming in versus money going out each month. Many businesses fail because they run out of cash, not because they are unprofitable. Build a simple month-by-month cash flow for your first 6 and 12 months.',
        keyTakeaway: 'Cash flow is the lifeline of your business. Track it monthly.',
      },
    ],
  },
  {
    id: 'c-marketing',
    category: 'Marketing',
    title: 'Marketing Your Business',
    description: 'Get your business noticed with practical, low-cost marketing.',
    duration: '24 min',
    lessons: [
      {
        id: 'c-marketing-l1',
        title: 'Marketing on a small budget',
        content: 'You do not need a big budget to market your business. WhatsApp, Instagram and Facebook Marketplace are some of the most powerful tools for local South African businesses. Post your product, share customer stories, and build daily consistency.',
        keyTakeaway: 'Consistent, simple social presence creates customers at no cost.',
      },
      {
        id: 'c-marketing-l2',
        title: 'Word of mouth that works',
        content: 'Word of mouth is the most trusted form of advertising. Delight every single customer, ask for reviews and referrals, and deliver quality consistently. Your customers become your greatest sales team.',
        keyTakeaway: 'A great product served by happy customers is your best marketing.',
      },
    ],
  },
  {
    id: 'c-operations',
    category: 'Operations',
    title: 'Customer Management',
    description: 'Serve customers so well that they return and refer you to others.',
    duration: '20 min',
    lessons: [
      {
        id: 'c-operations-l1',
        title: 'Build customer trust',
        content: 'Managing customers is about reliability. If you say a service is at 10am, arrive at 10am. Consistency builds trust faster than any advert. Keep simple records so you stay organised.',
        keyTakeaway: 'Reliability is the greatest way to build customer trust.',
      },
      {
        id: 'c-operations-l2',
        title: 'Handle complaints like a pro',
        content: 'Complaints are a gift. Listen carefully, do not take it personally, apologise sincerely, fix the problem fast, and follow up. Customers who were helped after a complaint often become your biggest champions.',
        keyTakeaway: 'A complaint handled well creates the most loyal customer.',
      },
    ],
  },
  {
    id: 'c-equipment',
    category: 'Operations',
    title: 'Equipment Planning',
    description: 'Identify the tools and equipment you need to run your business.',
    duration: '18 min',
    lessons: [
      {
        id: 'c-equipment-l1',
        title: 'Your essential equipment',
        content: 'Make a simple list of the equipment your business needs to operate and deliver. For a mobile car wash: pressure washer, generator, water tank, vacuum, and bucket kits. Work out the cost of each. This becomes your equipment requirement to present to sponsors.',
        keyTakeaway: 'Calculate the exact equipment you need and what each item costs.',
      },
      {
        id: 'c-equipment-l2',
        title: 'Quality versus cost',
        content: 'Buy reliable equipment that does not break quickly. Cheaper options are tempting but often cost more in repairs and downtime. Choose value and reliability, especially when your business depends on equipment running every day.',
        keyTakeaway: 'Reliable equipment protects your income.',
      },
    ],
  },
  {
    id: 'c-pitching',
    category: 'Pitching',
    title: 'Pitching Your Business',
    description: 'Present your business clearly and realistically in a powerful pitch.',
    duration: '26 min',
    lessons: [
      {
        id: 'c-pitching-l1',
        title: 'Tell a clear story',
        content: 'A pitch is a short, powerful story. Start with the problem, explain your solution, who your customers are, how you make money, what you have achieved, and what you need. Keep it simple, confident and honest.',
        keyTakeaway: 'A simple story solving a real problem is more powerful than any gimmick.',
      },
      {
        id: 'c-pitching-l2',
        title: 'Practise, record, repeat',
        content: 'Practice your pitch out loud. Record it on your phone, listen back, and improve. Get feedback from family and mentors. Memorise the flow, not a rigid script, so you sound natural and confident.',
        keyTakeaway: 'Confidence comes from repeated practice.',
      },
    ],
  },
];
