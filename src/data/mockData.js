import julianneAvatar from '../assets/avatars/julianne.png';
import tiktokUserAvatar from '../assets/avatars/tiktok_user.png';
import marcusAvatar from '../assets/avatars/marcus.png';
import agentAvatar from '../assets/avatars/agent.png';
import datPhamAvatar from '../assets/avatars/dat_pham.png';
import ngaTranAvatar from '../assets/avatars/nga_tran.png';

export const initialThreads = [
  {
    id: '1',
    name: 'Julianne Moore',
    phone: '0987654321',
    lastMessage: 'Is the Prism Pro model still in stock? I need it by Friday.',
    timestamp: '2m ago',
    channel: 'Messenger',
    status: 'Sales AI',
    phase: 'Sales_Phase',
    botActive: true,
    needsHuman: true,
    ltv: '$4,200',
    location: 'San Francisco, CA',
    sentiment: 'High',
    risk: '4.2%',
    tags: ['VIP', 'tag_consulting'],
    notes: 'Customer is looking for Prism Pro model in Obsidian Black. High intent.',
    nextFollowUp: 'in 4 hours',
    avatar: julianneAvatar
  },
  {
    id: '2',
    name: 'TikTok User_882',
    phone: '',
    lastMessage: 'How do I track my last order? It shows pending.',
    timestamp: '14m ago',
    channel: 'TikTok Shop',
    status: 'CS AI',
    phase: 'CS_Phase',
    botActive: true,
    needsHuman: false,
    ltv: '$150',
    location: 'New York, NY',
    sentiment: 'Neutral',
    risk: '12%',
    tags: ['tag_followup'],
    nextFollowUp: 'Tomorrow, 9:00 AM',
    avatar: tiktokUserAvatar
  },
  {
    id: '3',
    name: 'Marcus Aurelius',
    phone: '0123456789',
    lastMessage: 'The refund was processed. Thanks for the quick...',
    timestamp: '1h ago',
    channel: 'Messenger',
    status: 'Closed',
    phase: 'CS_Phase',
    botActive: false,
    needsHuman: false,
    ltv: '$12,500',
    location: 'Rome, IT',
    sentiment: 'High',
    risk: '0.5%',
    tags: ['Closed'],
    avatar: marcusAvatar
  }
];

export const initialMessages = {
  '1': [
    { id: 101, text: "Hi! I saw the Prism Pro on your TikTok shop. Is the 20% discount code \"PRISM20\" still valid? I'm ready to buy if I can use it!", sender: 'customer', time: '14:02' },
    { id: 102, text: "Absolutely, Julianne! The code PRISM20 is active for another 24 hours. Plus, as a VIP member, you're eligible for free express shipping today. Shall I apply the discount to your cart now?", sender: 'sales_ai', time: '14:02' },
    { id: 103, text: "That's great! One more thing, does it come in the Obsidian Black finish? I only saw the Silver one online.", sender: 'customer', time: '14:03' }
  ],
  '2': [
    { id: 201, text: "How do I track my last order? It shows pending.", sender: 'customer', time: '09:12' },
    { id: 202, text: "Let me look that up for you. Could you provide your order ID?", sender: 'cs_ai', time: '09:13' }
  ],
  '3': [
    { id: 301, text: "The refund was processed. Thanks for the quick response.", sender: 'customer', time: '08:00' },
    { id: 302, text: "You're welcome, Marcus. Let us know if you need anything else.", sender: 'cs_ai', time: '08:05' },
    { id: 303, text: "Conversation closed by agent.", sender: 'system', time: '08:10' }
  ]
};

export const defaultSettings = {
  waitDebounce: 3,
  chunkWPM: 135,
  autoFollow: true,
  delayHours: 24,
  followPrompt: "Hey [Customer_Name], just circling back to see if you had a moment to review that quote? We have limited stock on the Titanium finish...",
  sentimentThreshold: 85,
  stopwords: ['SCAM', 'LEGAL', 'REPRESENTATIVE'],
  botLanguage: 'English' // Default
};

export const botLanguages = [
  'Traditional Chinese',
  'English',
  'Vietnamese',
  'Korean'
];

export const staffList = [
  { id: '101', name: 'Dat Pham', role: 'Sales Lead', avatar: datPhamAvatar, status: 'Active', channels: ['Messenger', 'TikTok'] },
  { id: '102', name: 'Nga Tran', role: 'CS Agent', avatar: ngaTranAvatar, status: 'Away', channels: ['Messenger'] },
  { id: '103', name: 'Minh Nguyen', role: 'Support Specialist', avatar: datPhamAvatar, status: 'Active', channels: ['TikTok'] }
];

export const salesMetrics = {
  totalRevenue: "$42,850",
  conversionRate: "12.4%",
  funnel: [
    { label: "Leads", value: 5400, color: "#adc6ff" },
    { label: "Inquiries", value: 2100, color: "#4d8eff" },
    { label: "Closed", value: 670, color: "#4edea3" }
  ],
  topLeads: [
    { id: 't1', name: 'Tran Thanh', interest: 'iPhone 15 Pro', score: 92, channel: 'Messenger' },
    { id: 't2', name: 'Le Hoang', interest: 'MacBook Air M2', score: 88, channel: 'TikTok Shop' },
    { id: 't3', name: 'Vu Minh', interest: 'AirPods Max', score: 85, channel: 'Messenger' }
  ]
};

export const supportMetrics = {
  csat: 4.8,
  resolutionRate: "94%",
  avgResponseTime: "2m 14s",
  queue: [
    { id: 'q1', name: 'Nguyen An', issue: 'Refund Request', wait: '5m', channel: 'Messenger' },
    { id: 'q2', name: 'Hoang Kim', issue: 'Missing Item', wait: '12m', channel: 'TikTok Shop' }
  ]
};

export const analyticsData = {
  sentiment: { positive: 65, neutral: 25, negative: 10 },
  platformBreakdown: { messenger: 58, tiktok: 42 },
  dailyConversations: [120, 150, 180, 140, 210, 250, 310],
  insights: [
    { type: 'Anomaly Detected', message: 'Sudden 15% spike in Messenger checkout inquiries. Suggesting immediate bot scaling.' },
    { type: 'Sentiment Shift', message: 'Positive resonance increased by 8% in the Zalo sector following the Prism UI update.' }
  ],
  topThreads: [
    { name: 'Sarah Chen', volume: 'high', score: 98 },
    { name: 'Michael Ross', volume: 'medium', score: 82 },
    { name: 'Rachel Zane', volume: 'high', score: 95 }
  ]
};
