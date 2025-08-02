import { Company, Contact, Activity, CRMStats, ChatMessage, IndustryType, LeadStage, StageHistoryEntry } from "@/types/crm";

export const mockCompanies: Company[] = [
  {
    id: "1",
    name: "MedTech Innovations Ltd",
    leadStage: "Won",
    industry: "Medical Devices",
    city: "Cambridge",
    country: "United Kingdom",
    address: "45 Science Park, Cambridge, CB4 0WS",
    website: "https://medtech-innovations.co.uk",
    phone: "+44 1223 456789",
    email: "regulatory@medtech-innovations.co.uk",
    companySize: "50-100 employees",
    revenue: "£5M - £15M",
    description: "Innovative medical device manufacturer specializing in cardiac monitoring equipment. Currently expanding into EU markets and needs UKRP services for CE marking compliance.",
    languages: ["en", "de"],
    timezone: "Europe/London",
    lastActivity: "2024-01-28T14:30:00Z",
    nextAction: "Begin onboarding process",
    stageHistory: [
      { stage: "Enquiry", enteredAt: "2024-01-15T08:00:00Z", duration: 2 },
      { stage: "1st Follow Up", enteredAt: "2024-01-17T10:00:00Z", duration: 3 },
      { stage: "Meeting Booked", enteredAt: "2024-01-20T14:00:00Z", duration: 8 },
      { stage: "Won", enteredAt: "2024-01-28T14:30:00Z" }
    ],
    createdAt: "2024-01-15T08:00:00Z",
    updatedAt: "2024-01-28T14:30:00Z",
  },
  {
    id: "2",
    name: "BeautyLine Cosmetics",
    leadStage: "Meeting Booked",
    industry: "Cosmetics",
    city: "London",
    country: "United Kingdom",
    address: "12 Fashion Street, London, E1 6PX",
    website: "https://beautyline-cosmetics.com",
    phone: "+44 20 7123 4567",
    email: "compliance@beautyline-cosmetics.com",
    companySize: "20-50 employees",
    revenue: "£2M - £5M",
    description: "Luxury cosmetics brand looking to expand into EU market. Needs support with CPNP registration and responsible person services for their skincare line.",
    languages: ["en", "fr"],
    timezone: "Europe/London",
    lastActivity: "2024-01-29T16:45:00Z",
    nextAction: "Prepare for consultation meeting",
    stageHistory: [
      { stage: "Enquiry", enteredAt: "2024-01-20T10:15:00Z", duration: 1 },
      { stage: "1st Follow Up", enteredAt: "2024-01-21T09:00:00Z", duration: 2 },
      { stage: "2nd Follow Up", enteredAt: "2024-01-23T11:30:00Z", duration: 4 },
      { stage: "3rd Follow Up", enteredAt: "2024-01-27T14:00:00Z", duration: 2 },
      { stage: "Meeting Booked", enteredAt: "2024-01-29T16:45:00Z" }
    ],
    createdAt: "2024-01-20T10:15:00Z",
    updatedAt: "2024-01-29T16:45:00Z",
  },
  {
    id: "3",
    name: "VitalSupplements UK",
    leadStage: "3rd Follow Up",
    industry: "Food Supplements",
    city: "Bristol",
    country: "United Kingdom",
    address: "89 Health Avenue, Bristol, BS1 4QD",
    website: "https://vitalsupplements.co.uk",
    phone: "+44 117 987 6543",
    email: "info@vitalsupplements.co.uk",
    companySize: "10-20 employees",
    revenue: "£1M - £3M",
    description: "Growing food supplements company wanting to launch premium vitamin range in UK market. Needs regulatory support for novel food applications and labelling compliance.",
    languages: ["en"],
    timezone: "Europe/London",
    lastActivity: "2024-01-30T09:20:00Z",
    nextAction: "Address specific concerns and objections",
    stageHistory: [
      { stage: "Enquiry", enteredAt: "2024-01-25T12:00:00Z", duration: 1 },
      { stage: "1st Follow Up", enteredAt: "2024-01-26T10:00:00Z", duration: 2 },
      { stage: "2nd Follow Up", enteredAt: "2024-01-28T15:00:00Z", duration: 2 },
      { stage: "3rd Follow Up", enteredAt: "2024-01-30T09:20:00Z" }
    ],
    createdAt: "2024-01-25T12:00:00Z",
    updatedAt: "2024-01-30T09:20:00Z",
  },
  {
    id: "4",
    name: "CardioTech Solutions",
    leadStage: "Won",
    industry: "Medical Devices",
    city: "Oxford",
    country: "United Kingdom",
    address: "78 Innovation Drive, Oxford, OX1 2JD",
    website: "https://cardiotech-solutions.com",
    phone: "+44 1865 123456",
    email: "regulatory@cardiotech-solutions.com",
    companySize: "100-250 employees",
    revenue: "£10M - £25M",
    description: "Established medical device company manufacturing cardiac stents and catheters. Long-term client requiring ongoing UKRP and regulatory consulting services.",
    languages: ["en", "de"],
    timezone: "Europe/London",
    lastActivity: "2024-01-31T11:15:00Z",
    nextAction: "Begin onboarding process",
    stageHistory: [
      { stage: "Enquiry", enteredAt: "2023-12-10T09:30:00Z", duration: 5 },
      { stage: "1st Follow Up", enteredAt: "2023-12-15T11:00:00Z", duration: 7 },
      { stage: "Meeting Booked", enteredAt: "2023-12-22T14:00:00Z", duration: 14 },
      { stage: "Won", enteredAt: "2024-01-05T10:00:00Z" }
    ],
    createdAt: "2023-12-10T09:30:00Z",
    updatedAt: "2024-01-31T11:15:00Z",
  },
  {
    id: "5",
    name: "PureGlow Skincare",
    leadStage: "2nd Follow Up",
    industry: "Cosmetics",
    city: "Manchester",
    country: "United Kingdom",
    address: "156 Beauty Boulevard, Manchester, M1 3EF",
    website: "https://pureglow-skincare.co.uk",
    phone: "+44 161 234 5678",
    email: "enquiries@pureglow-skincare.co.uk",
    companySize: "5-10 employees",
    revenue: "£500K - £1M",
    description: "Boutique skincare brand developing organic anti-aging products. Seeking guidance on cosmetic product safety reporting and EU market entry.",
    languages: ["en"],
    timezone: "Europe/London",
    lastActivity: "2024-01-30T13:40:00Z",
    nextAction: "Provide case studies and service overview",
    stageHistory: [
      { stage: "Enquiry", enteredAt: "2024-01-18T14:20:00Z", duration: 3 },
      { stage: "1st Follow Up", enteredAt: "2024-01-21T10:00:00Z", duration: 7 },
      { stage: "2nd Follow Up", enteredAt: "2024-01-28T09:00:00Z" }
    ],
    createdAt: "2024-01-18T14:20:00Z",
    updatedAt: "2024-01-30T13:40:00Z",
  },
  {
    id: "6",
    name: "NutriMax Health",
    leadStage: "Enquiry",
    industry: "Food Supplements",
    city: "Birmingham",
    country: "United Kingdom",
    address: "34 Wellness Way, Birmingham, B5 7TR",
    website: "https://nutrimax-health.com",
    phone: "+44 121 567 8901",
    email: "contact@nutrimax-health.com",
    companySize: "20-50 employees",
    revenue: "£3M - £8M",
    description: "Sports nutrition company planning to launch protein powder range with novel ingredients. Initial enquiry about regulatory requirements for food supplements.",
    languages: ["en"],
    timezone: "Europe/London",
    lastActivity: "2024-02-01T15:20:00Z",
    nextAction: "Send initial response and qualification questions",
    stageHistory: [
      { stage: "Enquiry", enteredAt: "2024-02-01T15:20:00Z" }
    ],
    createdAt: "2024-02-01T15:20:00Z",
    updatedAt: "2024-02-01T15:20:00Z",
  },
  {
    id: "7",
    name: "DiagnosticPro Ltd",
    leadStage: "4th Follow Up",
    industry: "Medical Devices",
    city: "Edinburgh",
    country: "United Kingdom",
    address: "67 Medical Mile, Edinburgh, EH8 9YL",
    website: "https://diagnosticpro.co.uk",
    phone: "+44 131 345 6789",
    email: "regulatory@diagnosticpro.co.uk",
    companySize: "30-75 employees",
    revenue: "£8M - £20M",
    description: "Diagnostic equipment manufacturer developing rapid COVID testing devices. Requires regulatory strategy for CE marking and market authorization.",
    languages: ["en"],
    timezone: "Europe/Edinburgh",
    lastActivity: "2024-01-31T10:30:00Z",
    nextAction: "Propose meeting to discuss requirements",
    stageHistory: [
      { stage: "Enquiry", enteredAt: "2024-01-15T09:00:00Z", duration: 2 },
      { stage: "1st Follow Up", enteredAt: "2024-01-17T14:00:00Z", duration: 3 },
      { stage: "2nd Follow Up", enteredAt: "2024-01-20T11:00:00Z", duration: 4 },
      { stage: "3rd Follow Up", enteredAt: "2024-01-24T16:00:00Z", duration: 5 },
      { stage: "4th Follow Up", enteredAt: "2024-01-29T12:00:00Z" }
    ],
    createdAt: "2024-01-15T09:00:00Z",
    updatedAt: "2024-01-31T10:30:00Z",
  },
  {
    id: "8",
    name: "EcoBeauty Naturals",
    leadStage: "Lost",
    industry: "Cosmetics",
    city: "Brighton",
    country: "United Kingdom",
    address: "23 Green Street, Brighton, BN1 4JU",
    website: "https://ecobeauty-naturals.com",
    phone: "+44 1273 456789",
    email: "hello@ecobeauty-naturals.com",
    companySize: "5-15 employees",
    revenue: "£200K - £800K",
    description: "Small eco-friendly cosmetics startup. Lost opportunity due to budget constraints, but good candidate for future nurturing.",
    languages: ["en"],
    timezone: "Europe/London",
    lastActivity: "2024-01-25T16:00:00Z",
    nextAction: "Document reason and add to nurture list",
    stageHistory: [
      { stage: "Enquiry", enteredAt: "2024-01-10T11:00:00Z", duration: 3 },
      { stage: "1st Follow Up", enteredAt: "2024-01-13T10:00:00Z", duration: 5 },
      { stage: "2nd Follow Up", enteredAt: "2024-01-18T14:00:00Z", duration: 4 },
      { stage: "3rd Follow Up", enteredAt: "2024-01-22T09:00:00Z", duration: 3 },
      { stage: "Lost", enteredAt: "2024-01-25T16:00:00Z" }
    ],
    createdAt: "2024-01-10T11:00:00Z",
    updatedAt: "2024-01-25T16:00:00Z",
  }
];

export const mockContacts: Contact[] = [
  {
    id: "1",
    companyId: "1",
    firstName: "John",
    lastName: "Smith",
    fullName: "John Smith",
    title: "Chief Technology Officer",
    email: "john.smith@acmecorp.com",
    phone: "+44 20 7946 0959",
    isPrimary: true,
    createdAt: "2024-01-15T08:00:00Z",
    updatedAt: "2024-01-28T14:30:00Z",
  },
  {
    id: "2",
    companyId: "1",
    firstName: "Sarah",
    lastName: "Johnson",
    fullName: "Sarah Johnson",
    title: "Product Manager",
    email: "sarah.johnson@acmecorp.com",
    phone: "+44 20 7946 0960",
    isPrimary: false,
    createdAt: "2024-01-16T10:00:00Z",
    updatedAt: "2024-01-25T12:00:00Z",
  },
  {
    id: "3",
    companyId: "2",
    firstName: "Michael",
    lastName: "Brown",
    fullName: "Michael Brown",
    title: "Managing Director",
    email: "michael.brown@techsolutions.ltd",
    phone: "+44 161 123 4568",
    isPrimary: true,
    createdAt: "2024-01-20T10:15:00Z",
    updatedAt: "2024-01-29T16:45:00Z",
  },
  {
    id: "4",
    companyId: "3",
    firstName: "Emma",
    lastName: "Wilson",
    fullName: "Emma Wilson",
    title: "CEO & Founder",
    email: "emma.wilson@startupxyz.io",
    phone: "+44 117 987 6544",
    isPrimary: true,
    createdAt: "2024-01-25T12:00:00Z",
    updatedAt: "2024-01-30T09:20:00Z",
  },
  {
    id: "5",
    companyId: "4",
    firstName: "David",
    lastName: "Taylor",
    fullName: "David Taylor",
    title: "Head of Operations",
    email: "david.taylor@enterprisecorp.co.uk",
    phone: "+44 121 456 7891",
    isPrimary: true,
    createdAt: "2023-12-10T09:30:00Z",
    updatedAt: "2024-01-31T11:15:00Z",
  },
];

export const mockActivities: Activity[] = [
  {
    id: "1",
    companyId: "1",
    contactId: "1",
    type: "whatsapp",
    title: "WhatsApp Conversation",
    description: "Discussed Q4 performance and upcoming project requirements via WhatsApp.",
    date: "2024-01-28T14:00:00Z",
    userId: "user1",
    userName: "Harry Taylor",
    userAvatar: "HT",
    metadata: {
      messageThread: [
        {
          id: "msg1",
          sender: "John Smith",
          message: "Hi Harry, hope you're well! Could we schedule a quick chat about the Q4 performance?",
          timestamp: "2024-01-28T14:00:00Z",
          isIncoming: true
        },
        {
          id: "msg2",
          sender: "Harry Taylor",
          message: "Absolutely! I've prepared the quarterly report. How about a call at 3 PM?",
          timestamp: "2024-01-28T14:02:00Z",
          isIncoming: false
        },
        {
          id: "msg3",
          sender: "John Smith",
          message: "Perfect! Also, we're looking to expand our development team. Might need additional consulting hours.",
          timestamp: "2024-01-28T14:05:00Z",
          isIncoming: true
        },
        {
          id: "msg4",
          sender: "Harry Taylor",
          message: "Excellent news! I'll prepare some proposals for additional capacity. Let's discuss on the call.",
          timestamp: "2024-01-28T14:07:00Z",
          isIncoming: false
        }
      ]
    },
  },
  {
    id: "2",
    companyId: "1",
    contactId: "2",
    type: "file_upload",
    title: "Project Proposal Document",
    description: "Uploaded detailed proposal for the new mobile app development project including timeline and cost breakdown.",
    date: "2024-01-27T09:30:00Z",
    userId: "user1",
    userName: "Sarah Johnson",
    userAvatar: "SJ",
    metadata: {
      fileName: "Mobile_App_Proposal_v2.1.pdf",
      fileSize: "2.4 MB",
      fileType: "PDF",
      downloadUrl: "/files/Mobile_App_Proposal_v2.1.pdf"
    },
  },
  {
    id: "3",
    companyId: "2",
    contactId: "3",
    type: "call",
    title: "Initial Consultation Call",
    description: "Discovery call to understand their current web platform challenges and discuss potential solutions.",
    date: "2024-01-26T11:00:00Z",
    userId: "user1",
    userName: "Harry Taylor",
    userAvatar: "HT",
    metadata: {
      duration: "30 minutes",
      participants: ["Michael Brown", "Harry Taylor"]
    },
  },
  {
    id: "4",
    companyId: "2",
    type: "file_upload",
    title: "Website Redesign Proposal",
    description: "Comprehensive proposal including UX audit, design mockups, and development timeline.",
    date: "2024-01-25T16:00:00Z",
    userId: "user1",
    userName: "Harry Taylor",
    userAvatar: "HT",
    metadata: {
      fileName: "Website_Redesign_Proposal_TechSolutions.pdf",
      fileSize: "5.2 MB",
      fileType: "PDF",
      downloadUrl: "/files/Website_Redesign_Proposal_TechSolutions.pdf"
    },
  },
  {
    id: "5",
    companyId: "3",
    contactId: "4",
    type: "meeting",
    title: "Strategy Session",
    description: "In-person meeting to discuss go-to-market strategy and potential partnership opportunities.",
    date: "2024-01-24T13:30:00Z",
    userId: "user1",
    userName: "Harry Taylor",
    userAvatar: "HT",
    metadata: {
      duration: "90 minutes",
      location: "StartupXYZ Office, Bristol",
      participants: ["Emma Wilson", "Harry Taylor"]
    },
  },
  {
    id: "6",
    companyId: "1",
    type: "status_change",
    title: "Status Updated to Client",
    description: "Company status changed from Prospect to Client after successful contract signing.",
    date: "2024-01-23T10:00:00Z",
    userId: "user1",
    userName: "Harry Taylor",
    userAvatar: "HT",
    metadata: {
      previousStatus: "prospect",
      newStatus: "client",
    },
  },
  {
    id: "7",
    companyId: "4",
    contactId: "5",
    type: "contract",
    title: "Annual Contract Renewal",
    description: "Successfully renewed annual consulting contract. David confirmed budget approval for additional DevOps support services.",
    date: "2024-01-22T15:45:00Z",
    userId: "user1",
    userName: "Harry Taylor",
    userAvatar: "HT",
    metadata: {
      amount: "£120,000",
      duration: "12 months"
    },
  },
  {
    id: "8",
    companyId: "2",
    type: "task",
    title: "Technical Requirements Review",
    description: "Review technical requirements document and prepare detailed cost estimate for the proposed e-commerce platform.",
    date: "2024-01-21T12:00:00Z",
    userId: "user1",
    userName: "Harry Taylor",
    userAvatar: "HT",
    metadata: {
      dueDate: "2024-02-05T17:00:00Z",
    },
  },
  {
    id: "9",
    companyId: "1",
    contactId: "1",
    type: "chat",
    title: "Quick Project Update",
    description: "Brief chat about current project status and next deliverables.",
    date: "2024-01-20T16:30:00Z",
    userId: "user1",
    userName: "Harry Taylor",
    userAvatar: "HT",
    metadata: {
      messageThread: [
        {
          id: "chat1",
          sender: "Harry Taylor",
          message: "Hi John, quick update on the mobile app project. We've completed the wireframes and are ready for your review.",
          timestamp: "2024-01-20T16:30:00Z",
          isIncoming: false
        },
        {
          id: "chat2",
          sender: "John Smith",
          message: "Excellent! I'll review them by Friday. Can you also include the user flow diagrams?",
          timestamp: "2024-01-20T16:32:00Z",
          isIncoming: true
        },
        {
          id: "chat3",
          sender: "Harry Taylor",
          message: "Already prepared! I'll send them over with the wireframes package.",
          timestamp: "2024-01-20T16:33:00Z",
          isIncoming: false
        }
      ]
    },
  },
  {
    id: "10",
    companyId: "3",
    contactId: "4",
    type: "email",
    title: "Investment Pitch Deck Review",
    description: "Provided feedback on Emma's Series A pitch deck and suggested improvements for the technology section.",
    date: "2024-01-19T14:15:00Z",
    userId: "user1",
    userName: "Harry Taylor",
    userAvatar: "HT",
  },
  {
    id: "11",
    companyId: "4",
    type: "file_upload",
    title: "Q4 Performance Report",
    description: "Detailed quarterly performance analysis with recommendations for operational improvements.",
    date: "2024-01-18T11:20:00Z",
    userId: "user1",
    userName: "Harry Taylor",
    userAvatar: "HT",
    metadata: {
      fileName: "Q4_2023_Performance_Report_Enterprise.xlsx",
      fileSize: "1.8 MB",
      fileType: "Excel",
      downloadUrl: "/files/Q4_2023_Performance_Report_Enterprise.xlsx"
    },
  },
  {
    id: "12",
    companyId: "5",
    type: "call",
    title: "Digital Marketing Strategy Call",
    description: "Discussed their current digital marketing challenges and proposed a comprehensive strategy for Q1 2024.",
    date: "2024-01-17T10:00:00Z",
    userId: "user1",
    userName: "Harry Taylor",
    userAvatar: "HT",
    metadata: {
      duration: "45 minutes",
      participants: ["Digital Dynamics Team", "Harry Taylor"]
    },
  },
  {
    id: "13",
    companyId: "2",
    contactId: "3",
    type: "note",
    title: "Follow-up Notes",
    description: "Michael expressed interest in expanding to e-commerce. Needs mobile-first approach due to 70% mobile traffic. Budget range: £25k-40k.",
    date: "2024-01-16T15:45:00Z",
    userId: "user1",
    userName: "Harry Taylor",
    userAvatar: "HT",
  },
  {
    id: "14",
    companyId: "1",
    type: "system",
    title: "Company Profile Updated",
    description: "Updated company information including new contact details and team size.",
    date: "2024-01-15T09:00:00Z",
    userId: "system",
    userName: "System",
    userAvatar: "SY",
  },
];

export const mockCRMStats: CRMStats = {
  totalCompanies: mockCompanies.length,
  leads: mockCompanies.filter(c => ["Enquiry", "1st Follow Up", "2nd Follow Up", "3rd Follow Up", "4th Follow Up", "5th Follow Up"].includes(c.leadStage)).length,
  prospects: mockCompanies.filter(c => c.leadStage === "Meeting Booked").length,
  clients: mockCompanies.filter(c => c.leadStage === "Won").length,
  revenueThisMonth: "£125,000",
  activitiesThisWeek: mockActivities.filter(a => {
    const activityDate = new Date(a.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return activityDate > weekAgo;
  }).length,
};

// Pipeline analytics helper functions
export const getPipelineMetrics = () => {
  const stageDistribution = mockCompanies.reduce((acc, company) => {
    acc[company.leadStage] = (acc[company.leadStage] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const industryDistribution = mockCompanies.reduce((acc, company) => {
    acc[company.industry] = (acc[company.industry] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalEnquiries = stageDistribution["Enquiry"] || 0;
  const totalMeetings = stageDistribution["Meeting Booked"] || 0;
  const totalWon = stageDistribution["Won"] || 0;
  const totalCompanies = mockCompanies.length;

  return {
    totalLeads: totalCompanies,
    stageDistribution,
    industryDistribution,
    conversionRates: {
      enquiryToMeeting: totalEnquiries > 0 ? Math.round((totalMeetings / totalEnquiries) * 100) : 0,
      meetingToWon: totalMeetings > 0 ? Math.round((totalWon / totalMeetings) * 100) : 0,
      overallConversion: totalCompanies > 0 ? Math.round((totalWon / totalCompanies) * 100) : 0,
    },
    averageTimeInStage: {
      "Enquiry": 2,
      "1st Follow Up": 4,
      "2nd Follow Up": 5,
      "3rd Follow Up": 4,
      "4th Follow Up": 5,
      "5th Follow Up": 3,
      "Meeting Booked": 10,
      "Won": 0,
      "Lost": 0,
    }
  };
};

// Helper functions
export function getCompanyById(id: string): Company | undefined {
  return mockCompanies.find(company => company.id === id);
}

export function getContactsByCompanyId(companyId: string): Contact[] {
  return mockContacts.filter(contact => contact.companyId === companyId);
}

export function getActivitiesByCompanyId(companyId: string): Activity[] {
  return mockActivities
    .filter(activity => activity.companyId === companyId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPrimaryContact(companyId: string): Contact | undefined {
  return mockContacts.find(contact => 
    contact.companyId === companyId && contact.isPrimary
  );
}