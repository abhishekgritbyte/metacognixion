// =============================================================================
// FILE: lib/i18n/locales/ar.ts
// Arabic Translations (RTL)
// =============================================================================

import { Translations } from './en';

const ar: Translations = {
  meta: {
    siteName: 'MetaCognixion',
    tagline: 'تنفيذ عالمي. قيادة أمريكية.',
    description: 'تطوير الذكاء الاصطناعي للمؤسسات، حلول البلوكشين، محاكاة XR وخدمات إنقاذ المشاريع الطارئة.',
  },

  common: {
    loading: 'جاري التحميل...',
    error: 'حدث خطأ',
    retry: 'حاول مرة أخرى',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    save: 'حفظ',
    delete: 'حذف',
    edit: 'تعديل',
    close: 'إغلاق',
    back: 'رجوع',
    next: 'التالي',
    submit: 'إرسال',
    search: 'بحث',
    filter: 'تصفية',
    export: 'تصدير',
    viewAll: 'عرض الكل',
    learnMore: 'معرفة المزيد',
    getStarted: 'ابدأ الآن',
    contactUs: 'اتصل بنا',
    yes: 'نعم',
    no: 'لا',
  },

  nav: {
    home: 'الرئيسية',
    services: 'الخدمات',
    industries: 'القطاعات',
    about: 'من نحن',
    contact: 'اتصل بنا',
    blog: 'المدونة',
    careers: 'الوظائف',
    emergency: 'إنقاذ طارئ',
    government: 'الخدمات الحكومية',
  },

  atlas: {
    title: 'أطلس',
    subtitle: 'مساعد ذكي',
    online: 'متصل',
    offline: 'غير متصل',
    typing: 'أطلس يكتب...',
    placeholder: 'اكتب رسالتك...',
    send: 'إرسال',
    voiceCall: 'مكالمة صوتية',
    
    welcome: 'مرحباً! أنا أطلس من MetaCognixion. كيف يمكنني مساعدتك اليوم؟',
    welcomeBack: 'مرحباً بعودتك! كيف يمكنني مساعدتك؟',
    
    quickReplies: {
      emergency: '🚨 إنقاذ طارئ',
      newProject: '🚀 مشروع جديد',
      government: '🏛️ حكومي',
      pricing: '💰 الأسعار',
      schedule: '📅 جدولة مكالمة',
    },
    
    askEmail: 'ما هو بريدك الإلكتروني؟',
    askPhone: 'ما هو أفضل رقم للتواصل معك؟',
    askCompany: 'ما هي الشركة التي تمثلها؟',
    askProject: 'أخبرني عن مشروعك.',
    askTimeline: 'ما هو الجدول الزمني لمشروعك؟',
    askBudget: 'هل لديك نطاق ميزانية محدد؟',
    
    thankYou: 'شكراً لهذه المعلومات.',
    gotIt: 'فهمت!',
    understood: 'أفهم ذلك.',
    
    availableSlots: 'إليك المواعيد المتاحة القادمة:',
    bookingConfirmed: 'تم جدولة اجتماعك!',
    bookingFailed: 'تعذر الحجز في هذا الوقت. يرجى المحاولة مرة أخرى.',
    
    connectionError: 'مشكلة في الاتصال. يرجى التحقق من الإنترنت والمحاولة مرة أخرى.',
    generalError: 'أعتذر، واجهت مشكلة. يرجى المحاولة مرة أخرى.',
  },

  services: {
    title: 'خدماتنا',
    subtitle: 'حلول تقنية شاملة',
    
    aiDevelopment: {
      title: 'تطوير الذكاء الاصطناعي',
      description: 'وكلاء ذكاء اصطناعي مخصصون، نماذج تعلم الآلة وحلول الأتمتة الذكية.',
    },
    blockchain: {
      title: 'البلوكشين و Web3',
      description: 'العقود الذكية، منصات التمويل اللامركزي وحلول البلوكشين للمؤسسات.',
    },
    xrSimulation: {
      title: 'XR والمحاكاة',
      description: 'التدريب بالواقع الافتراضي، تطبيقات الواقع المعزز والتوائم الرقمية.',
    },
    lmsXr: {
      title: 'أنظمة إدارة التعلم و XR',
      description: 'أنظمة إدارة تعلم غامرة مع تكامل VR/AR.',
    },
    saas: {
      title: 'منصات SaaS',
      description: 'حلول برمجيات كخدمة قابلة للتوسع للمؤسسات.',
    },
    takeover: {
      title: 'إنقاذ طارئ',
      description: 'أنقذ المشاريع المتعثرة مع فريق التدخل السريع.',
    },
    customSoftware: {
      title: 'برمجيات مخصصة',
      description: 'تطبيقات مؤسسية مصممة حسب احتياجاتك.',
    },
  },

  industries: {
    title: 'القطاعات التي نخدمها',
    government: 'الحكومة والدفاع',
    education: 'التعليم',
    enterprise: 'المؤسسات',
    healthcare: 'الرعاية الصحية',
    finance: 'المالية',
    retail: 'التجزئة',
  },

  leadTypes: {
    emergency: 'طارئ',
    government: 'حكومي',
    standard: 'عادي',
  },

  leadStatus: {
    new: 'جديد',
    qualified: 'مؤهل',
    contacted: 'تم التواصل',
    meetingScheduled: 'تم جدولة اجتماع',
    proposalSent: 'تم إرسال العرض',
    won: 'ناجح',
    lost: 'خسارة',
  },

  timeline: {
    immediate: 'فوري (72 ساعة)',
    urgent: 'عاجل (7 أيام)',
    standard: 'عادي (14 يوم)',
    flexible: 'مرن (30 يوم)',
    planning: 'تخطيط (60+ يوم)',
  },

  admin: {
    title: 'مركز القيادة',
    dashboard: 'لوحة التحكم',
    leads: 'العملاء المحتملون',
    conversations: 'المحادثات',
    bookings: 'الحجوزات',
    analytics: 'التحليلات',
    settings: 'الإعدادات',
    security: 'الأمان',
    
    totalLeads: 'إجمالي العملاء المحتملين',
    todayLeads: 'عملاء اليوم',
    weekLeads: 'هذا الأسبوع',
    conversionRate: 'معدل التحويل',
    activeConversations: 'المحادثات النشطة',
    upcomingBookings: 'الحجوزات القادمة',
    
    newLead: 'عميل محتمل جديد',
    exportData: 'تصدير البيانات',
    viewDetails: 'عرض التفاصيل',
    
    allStatuses: 'جميع الحالات',
    allTypes: 'جميع الأنواع',
    dateRange: 'نطاق التاريخ',
  },

  forms: {
    firstName: 'الاسم الأول',
    lastName: 'اسم العائلة',
    email: 'البريد الإلكتروني',
    phone: 'رقم الهاتف',
    company: 'الشركة',
    jobTitle: 'المسمى الوظيفي',
    message: 'الرسالة',
    projectDescription: 'وصف المشروع',
    budget: 'نطاق الميزانية',
    timeline: 'الجدول الزمني',
    required: 'مطلوب',
    optional: 'اختياري',
    
    invalidEmail: 'يرجى إدخال بريد إلكتروني صالح',
    invalidPhone: 'يرجى إدخال رقم هاتف صالح',
  },

  booking: {
    scheduleCall: 'جدولة مكالمة',
    selectTime: 'اختر الوقت',
    confirmBooking: 'تأكيد الحجز',
    meetingType: 'نوع الاجتماع',
    duration: 'المدة',
    timezone: 'المنطقة الزمنية',
    
    types: {
      discovery: 'مكالمة استكشافية',
      emergency: 'استشارة طارئة',
      government: 'إحاطة حكومية',
    },
  },

  footer: {
    tagline: 'تنفيذ عالمي. قيادة أمريكية.',
    copyright: '© 2024 MetaCognixion. جميع الحقوق محفوظة.',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الخدمة',
    contact: 'اتصل بنا',
  },

  errors: {
    404: 'الصفحة غير موجودة',
    500: 'خطأ في الخادم',
    unauthorized: 'وصول غير مصرح',
    forbidden: 'الوصول مرفوض',
    rateLimit: 'طلبات كثيرة جداً. يرجى الانتظار لحظة.',
  },
};

export default ar;
