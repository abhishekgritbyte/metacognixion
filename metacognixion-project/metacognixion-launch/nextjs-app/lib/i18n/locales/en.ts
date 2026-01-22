// =============================================================================
// FILE: lib/i18n/locales/en.ts
// English Translations (Default)
// =============================================================================

const en = {
  // Meta & Branding
  meta: {
    siteName: 'MetaCognixion',
    tagline: 'Global Execution. American Command.',
    description: 'Enterprise AI development, blockchain solutions, XR simulation, and emergency project takeover services.',
  },

  // Common
  common: {
    loading: 'Loading...',
    error: 'An error occurred',
    retry: 'Try again',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    close: 'Close',
    back: 'Back',
    next: 'Next',
    submit: 'Submit',
    search: 'Search',
    filter: 'Filter',
    export: 'Export',
    viewAll: 'View all',
    learnMore: 'Learn more',
    getStarted: 'Get started',
    contactUs: 'Contact us',
    yes: 'Yes',
    no: 'No',
  },

  // Navigation
  nav: {
    home: 'Home',
    services: 'Services',
    industries: 'Industries',
    about: 'About',
    contact: 'Contact',
    blog: 'Insights',
    careers: 'Careers',
    emergency: 'Emergency Takeover',
    government: 'Government Services',
  },

  // Atlas AI Chat Widget
  atlas: {
    title: 'Atlas',
    subtitle: 'AI Assistant',
    online: 'Online',
    offline: 'Offline',
    typing: 'Atlas is typing...',
    placeholder: 'Type your message...',
    send: 'Send',
    voiceCall: 'Voice call',
    
    // Welcome messages
    welcome: "Hello! I'm Atlas from MetaCognixion. How can I help you today?",
    welcomeBack: 'Welcome back! How can I assist you?',
    
    // Quick replies
    quickReplies: {
      emergency: '🚨 Emergency Takeover',
      newProject: '🚀 New Project',
      government: '🏛️ Government',
      pricing: '💰 Pricing',
      schedule: '📅 Schedule Call',
    },
    
    // Conversation phases
    askEmail: 'What\'s your email address?',
    askPhone: 'What\'s the best phone number to reach you?',
    askCompany: 'What company do you represent?',
    askProject: 'Tell me about your project.',
    askTimeline: 'What\'s your timeline for this project?',
    askBudget: 'Do you have a budget range in mind?',
    
    // Responses
    thankYou: 'Thank you for that information.',
    gotIt: 'Got it!',
    understood: 'I understand.',
    
    // Booking
    availableSlots: 'Here are the next available times:',
    bookingConfirmed: 'Your meeting has been scheduled!',
    bookingFailed: 'Unable to book at this time. Please try again.',
    
    // Errors
    connectionError: 'Connection issue. Please check your internet and try again.',
    generalError: 'I apologize, but I encountered an issue. Please try again.',
  },

  // Services
  services: {
    title: 'Our Services',
    subtitle: 'End-to-end technology solutions',
    
    aiDevelopment: {
      title: 'AI Development',
      description: 'Custom AI agents, machine learning models, and intelligent automation solutions.',
    },
    blockchain: {
      title: 'Blockchain & Web3',
      description: 'Smart contracts, DeFi platforms, and enterprise blockchain solutions.',
    },
    xrSimulation: {
      title: 'XR & Simulation',
      description: 'Virtual reality training, AR applications, and digital twins.',
    },
    lmsXr: {
      title: 'LMS & XR Training',
      description: 'Immersive learning management systems with VR/AR integration.',
    },
    saas: {
      title: 'SaaS Platforms',
      description: 'Scalable software-as-a-service solutions for enterprises.',
    },
    takeover: {
      title: 'Emergency Takeover',
      description: 'Rescue failing projects with our rapid intervention team.',
    },
    customSoftware: {
      title: 'Custom Software',
      description: 'Bespoke enterprise applications tailored to your needs.',
    },
  },

  // Industries
  industries: {
    title: 'Industries We Serve',
    government: 'Government & Defense',
    education: 'Education',
    enterprise: 'Enterprise',
    healthcare: 'Healthcare',
    finance: 'Finance',
    retail: 'Retail',
  },

  // Lead Types
  leadTypes: {
    emergency: 'Emergency',
    government: 'Government',
    standard: 'Standard',
  },

  // Lead Status
  leadStatus: {
    new: 'New',
    qualified: 'Qualified',
    contacted: 'Contacted',
    meetingScheduled: 'Meeting Scheduled',
    proposalSent: 'Proposal Sent',
    won: 'Won',
    lost: 'Lost',
  },

  // Timeline
  timeline: {
    immediate: 'Immediate (72 hours)',
    urgent: 'Urgent (7 days)',
    standard: 'Standard (14 days)',
    flexible: 'Flexible (30 days)',
    planning: 'Planning (60+ days)',
  },

  // Admin Dashboard
  admin: {
    title: 'Command Center',
    dashboard: 'Dashboard',
    leads: 'Leads',
    conversations: 'Conversations',
    bookings: 'Bookings',
    analytics: 'Analytics',
    settings: 'Settings',
    security: 'Security',
    
    // Stats
    totalLeads: 'Total Leads',
    todayLeads: 'Today\'s Leads',
    weekLeads: 'This Week',
    conversionRate: 'Conversion Rate',
    activeConversations: 'Active Conversations',
    upcomingBookings: 'Upcoming Bookings',
    
    // Actions
    newLead: 'New Lead',
    exportData: 'Export Data',
    viewDetails: 'View Details',
    
    // Filters
    allStatuses: 'All Statuses',
    allTypes: 'All Types',
    dateRange: 'Date Range',
  },

  // Forms
  forms: {
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email Address',
    phone: 'Phone Number',
    company: 'Company',
    jobTitle: 'Job Title',
    message: 'Message',
    projectDescription: 'Project Description',
    budget: 'Budget Range',
    timeline: 'Timeline',
    required: 'Required',
    optional: 'Optional',
    
    // Validation
    invalidEmail: 'Please enter a valid email address',
    invalidPhone: 'Please enter a valid phone number',
    required: 'This field is required',
  },

  // Booking
  booking: {
    scheduleCall: 'Schedule a Call',
    selectTime: 'Select a time',
    confirmBooking: 'Confirm Booking',
    meetingType: 'Meeting Type',
    duration: 'Duration',
    timezone: 'Timezone',
    
    types: {
      discovery: 'Discovery Call',
      emergency: 'Emergency Consultation',
      government: 'Government Briefing',
    },
  },

  // Footer
  footer: {
    tagline: 'Global Execution. American Command.',
    copyright: '© 2024 MetaCognixion. All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    contact: 'Contact',
  },

  // Errors
  errors: {
    404: 'Page not found',
    500: 'Server error',
    unauthorized: 'Unauthorized access',
    forbidden: 'Access denied',
    rateLimit: 'Too many requests. Please wait a moment.',
  },
};

export default en;
export type Translations = typeof en;
