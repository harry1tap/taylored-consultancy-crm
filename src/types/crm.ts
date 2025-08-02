export interface Company {
  id: string;
  name: string;
  leadStage: LeadStage;
  industry: IndustryType;
  city: string;
  country: string;
  address: string;
  website: string;
  phone: string;
  email: string;
  companySize: string;
  revenue?: string;
  description?: string;
  languages?: string[];
  timezone?: string;
  lastActivity?: string;
  nextAction?: string;
  stageHistory: StageHistoryEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  id: string;
  companyId: string;
  firstName: string;
  lastName: string;
  fullName: string;
  title: string;
  email: string;
  phone: string;
  isPrimary: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ActivityType = 
  | "call" 
  | "email" 
  | "meeting" 
  | "proposal" 
  | "contract" 
  | "payment" 
  | "note" 
  | "task"
  | "status_change"
  | "whatsapp"
  | "chat"
  | "file_upload"
  | "system";

export interface Activity {
  id: string;
  companyId: string;
  contactId?: string;
  type: ActivityType;
  title: string;
  description: string;
  date: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  isExpanded?: boolean;
  metadata?: {
    previousStatus?: string;
    newStatus?: string;
    amount?: string;
    dueDate?: string;
    fileName?: string;
    fileSize?: string;
    fileType?: string;
    downloadUrl?: string;
    messageThread?: ChatMessage[];
    duration?: string;
    location?: string;
    participants?: string[];
    [key: string]: unknown;
  };
}

export interface ChatMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: string;
  isIncoming: boolean;
}

export interface FileAttachment {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadedAt: string;
  uploadedBy: string;
  downloadUrl: string;
}

export interface CRMStats {
  totalCompanies: number;
  leads: number;
  prospects: number;
  clients: number;
  revenueThisMonth: string;
  activitiesThisWeek: number;
}

export interface CompanyFilters {
  leadStage?: LeadStage;
  industry?: IndustryType;
  search?: string;
}

// Industry types for regulatory affairs consultancy
export type IndustryType = "Medical Devices" | "Cosmetics" | "Food Supplements";

// Lead stage pipeline
export type LeadStage = "Enquiry" | "1st Follow Up" | "2nd Follow Up" | "3rd Follow Up" | "4th Follow Up" | "5th Follow Up" | "Meeting Booked" | "Won" | "Lost";

// Stage history entry
export interface StageHistoryEntry {
  stage: LeadStage;
  enteredAt: string;
  duration?: number; // in days
}

// Industry configuration
export const INDUSTRIES = {
  "Medical Devices": {
    label: "Medical Devices",
    color: "bg-red-100 text-red-800",
    icon: "🏥"
  },
  "Cosmetics": {
    label: "Cosmetics",
    color: "bg-pink-100 text-pink-800",
    icon: "💄"
  },
  "Food Supplements": {
    label: "Food Supplements",
    color: "bg-green-100 text-green-800",
    icon: "💊"
  }
} as const;

// Lead stage configuration with progression rules
export const LEAD_STAGES = {
  "Enquiry": {
    label: "Enquiry",
    color: "bg-blue-100 text-blue-800",
    order: 1,
    nextAction: "Send initial response and qualification questions"
  },
  "1st Follow Up": {
    label: "1st Follow Up",
    color: "bg-yellow-100 text-yellow-800",
    order: 2,
    nextAction: "Provide service overview and case studies"
  },
  "2nd Follow Up": {
    label: "2nd Follow Up",
    color: "bg-orange-100 text-orange-800",
    order: 3,
    nextAction: "Address specific questions and concerns"
  },
  "3rd Follow Up": {
    label: "3rd Follow Up",
    color: "bg-red-100 text-red-800",
    order: 4,
    nextAction: "Propose meeting to discuss requirements in detail"
  },
  "4th Follow Up": {
    label: "4th Follow Up",
    color: "bg-purple-100 text-purple-800",
    order: 5,
    nextAction: "Send final proposal with competitive pricing"
  },
  "5th Follow Up": {
    label: "5th Follow Up",
    color: "bg-indigo-100 text-indigo-800",
    order: 6,
    nextAction: "Make direct contact attempt or nurture for future"
  },
  "Meeting Booked": {
    label: "Meeting Booked",
    color: "bg-cyan-100 text-cyan-800",
    order: 7,
    nextAction: "Prepare meeting agenda and proposal materials"
  },
  "Won": {
    label: "Won",
    color: "bg-green-100 text-green-800",
    order: 8,
    nextAction: "Begin onboarding process"
  },
  "Lost": {
    label: "Lost",
    color: "bg-gray-100 text-gray-800",
    order: 9,
    nextAction: "Document reason and add to nurture list"
  }
} as const;

export const ACTIVITY_TYPES = {
  call: { label: "Call", icon: "📞", color: "bg-blue-100 text-blue-800" },
  email: { label: "Email", icon: "📧", color: "bg-purple-100 text-purple-800" },
  meeting: { label: "Meeting", icon: "🤝", color: "bg-green-100 text-green-800" },
  proposal: { label: "Proposal", icon: "📄", color: "bg-orange-100 text-orange-800" },
  contract: { label: "Contract", icon: "📋", color: "bg-indigo-100 text-indigo-800" },
  payment: { label: "Payment", icon: "💰", color: "bg-emerald-100 text-emerald-800" },
  note: { label: "Note", icon: "📝", color: "bg-gray-100 text-gray-800" },
  task: { label: "Task", icon: "✅", color: "bg-cyan-100 text-cyan-800" },
  status_change: { label: "Status Change", icon: "🔄", color: "bg-amber-100 text-amber-800" },
  whatsapp: { label: "WhatsApp", icon: "💬", color: "bg-green-100 text-green-800" },
  chat: { label: "Chat", icon: "💬", color: "bg-blue-100 text-blue-800" },
  file_upload: { label: "File Upload", icon: "📎", color: "bg-gray-100 text-gray-800" },
  system: { label: "System", icon: "⚙️", color: "bg-slate-100 text-slate-800" },
} as const;

export interface ActivityFilters {
  type?: ActivityType;
  dateRange?: {
    start: string;
    end: string;
  };
  search?: string;
  user?: string;
}

export const LANGUAGE_FLAGS = {
  'en': { flag: '🇬🇧', name: 'English' },
  'fr': { flag: '🇫🇷', name: 'French' },
  'cs': { flag: '🇨🇿', name: 'Czech' },
  'de': { flag: '🇩🇪', name: 'German' },
  'es': { flag: '🇪🇸', name: 'Spanish' },
  'it': { flag: '🇮🇹', name: 'Italian' },
} as const;

// Pipeline utilities
export const getNextStage = (currentStage: LeadStage): LeadStage | null => {
  const currentOrder = LEAD_STAGES[currentStage].order;
  const nextStage = Object.entries(LEAD_STAGES).find(
    ([, config]) => config.order === currentOrder + 1
  );
  return nextStage ? (nextStage[0] as LeadStage) : null;
};

export const canMoveToStage = (fromStage: LeadStage, toStage: LeadStage): boolean => {
  const fromOrder = LEAD_STAGES[fromStage].order;
  const toOrder = LEAD_STAGES[toStage].order;
  
  // Can always move to "Lost"
  if (toStage === "Lost") return true;
  
  // Can only move forward or stay same (except to Lost)
  return toOrder >= fromOrder;
};

export const getStageProgress = (stage: LeadStage): number => {
  const order = LEAD_STAGES[stage].order;
  const maxOrder = Math.max(...Object.values(LEAD_STAGES).map(s => s.order));
  return Math.round((order / maxOrder) * 100);
};

export interface PipelineMetrics {
  totalLeads: number;
  stageDistribution: Record<LeadStage, number>;
  industryDistribution: Record<IndustryType, number>;
  conversionRates: {
    enquiryToMeeting: number;
    meetingToWon: number;
    overallConversion: number;
  };
  averageTimeInStage: Record<LeadStage, number>;
}