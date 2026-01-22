// =============================================================================
// FILE: lib/i18n/locales/zh.ts
// Chinese (Simplified) Translations
// =============================================================================

import { Translations } from './en';

const zh: Translations = {
  meta: {
    siteName: 'MetaCognixion',
    tagline: '全球执行。美国指挥。',
    description: '企业AI开发、区块链解决方案、XR模拟和紧急项目接管服务。',
  },

  common: {
    loading: '加载中...',
    error: '发生错误',
    retry: '重试',
    cancel: '取消',
    confirm: '确认',
    save: '保存',
    delete: '删除',
    edit: '编辑',
    close: '关闭',
    back: '返回',
    next: '下一步',
    submit: '提交',
    search: '搜索',
    filter: '筛选',
    export: '导出',
    viewAll: '查看全部',
    learnMore: '了解更多',
    getStarted: '开始',
    contactUs: '联系我们',
    yes: '是',
    no: '否',
  },

  nav: {
    home: '首页',
    services: '服务',
    industries: '行业',
    about: '关于',
    contact: '联系',
    blog: '博客',
    careers: '招聘',
    emergency: '紧急接管',
    government: '政府服务',
  },

  atlas: {
    title: 'Atlas',
    subtitle: 'AI助手',
    online: '在线',
    offline: '离线',
    typing: 'Atlas正在输入...',
    placeholder: '输入您的消息...',
    send: '发送',
    voiceCall: '语音通话',
    
    welcome: '您好！我是MetaCognixion的Atlas。今天我能为您提供什么帮助？',
    welcomeBack: '欢迎回来！我能为您提供什么帮助？',
    
    quickReplies: {
      emergency: '🚨 紧急接管',
      newProject: '🚀 新项目',
      government: '🏛️ 政府',
      pricing: '💰 价格',
      schedule: '📅 预约电话',
    },
    
    askEmail: '您的电子邮件地址是什么？',
    askPhone: '联系您的最佳电话号码是什么？',
    askCompany: '您代表哪家公司？',
    askProject: '请介绍一下您的项目。',
    askTimeline: '您的项目时间表是什么？',
    askBudget: '您有预算范围吗？',
    
    thankYou: '感谢您提供的信息。',
    gotIt: '明白了！',
    understood: '我理解了。',
    
    availableSlots: '以下是可用的时间段：',
    bookingConfirmed: '您的会议已预约！',
    bookingFailed: '目前无法预约。请重试。',
    
    connectionError: '连接问题。请检查您的网络并重试。',
    generalError: '抱歉，我遇到了问题。请重试。',
  },

  services: {
    title: '我们的服务',
    subtitle: '端到端技术解决方案',
    
    aiDevelopment: {
      title: 'AI开发',
      description: '定制AI代理、机器学习模型和智能自动化解决方案。',
    },
    blockchain: {
      title: '区块链与Web3',
      description: '智能合约、DeFi平台和企业区块链解决方案。',
    },
    xrSimulation: {
      title: 'XR与模拟',
      description: '虚拟现实培训、AR应用和数字孪生。',
    },
    lmsXr: {
      title: 'LMS与XR培训',
      description: '集成VR/AR的沉浸式学习管理系统。',
    },
    saas: {
      title: 'SaaS平台',
      description: '为企业提供可扩展的软件即服务解决方案。',
    },
    takeover: {
      title: '紧急接管',
      description: '通过我们的快速干预团队挽救失败的项目。',
    },
    customSoftware: {
      title: '定制软件',
      description: '根据您的需求定制企业应用程序。',
    },
  },

  industries: {
    title: '服务行业',
    government: '政府与国防',
    education: '教育',
    enterprise: '企业',
    healthcare: '医疗',
    finance: '金融',
    retail: '零售',
  },

  leadTypes: {
    emergency: '紧急',
    government: '政府',
    standard: '标准',
  },

  leadStatus: {
    new: '新建',
    qualified: '已验证',
    contacted: '已联系',
    meetingScheduled: '已预约会议',
    proposalSent: '已发送提案',
    won: '已成交',
    lost: '已失败',
  },

  timeline: {
    immediate: '立即（72小时）',
    urgent: '紧急（7天）',
    standard: '标准（14天）',
    flexible: '灵活（30天）',
    planning: '规划（60+天）',
  },

  admin: {
    title: '指挥中心',
    dashboard: '仪表板',
    leads: '潜在客户',
    conversations: '对话',
    bookings: '预约',
    analytics: '分析',
    settings: '设置',
    security: '安全',
    
    totalLeads: '总潜在客户',
    todayLeads: '今日潜在客户',
    weekLeads: '本周',
    conversionRate: '转化率',
    activeConversations: '活跃对话',
    upcomingBookings: '即将到来的预约',
    
    newLead: '新潜在客户',
    exportData: '导出数据',
    viewDetails: '查看详情',
    
    allStatuses: '所有状态',
    allTypes: '所有类型',
    dateRange: '日期范围',
  },

  forms: {
    firstName: '名字',
    lastName: '姓氏',
    email: '电子邮件地址',
    phone: '电话号码',
    company: '公司',
    jobTitle: '职位',
    message: '消息',
    projectDescription: '项目描述',
    budget: '预算范围',
    timeline: '时间表',
    required: '必填',
    optional: '可选',
    
    invalidEmail: '请输入有效的电子邮件地址',
    invalidPhone: '请输入有效的电话号码',
  },

  booking: {
    scheduleCall: '预约电话',
    selectTime: '选择时间',
    confirmBooking: '确认预约',
    meetingType: '会议类型',
    duration: '时长',
    timezone: '时区',
    
    types: {
      discovery: '发现电话',
      emergency: '紧急咨询',
      government: '政府简报',
    },
  },

  footer: {
    tagline: '全球执行。美国指挥。',
    copyright: '© 2024 MetaCognixion。保留所有权利。',
    privacy: '隐私政策',
    terms: '服务条款',
    contact: '联系',
  },

  errors: {
    404: '页面未找到',
    500: '服务器错误',
    unauthorized: '未授权访问',
    forbidden: '访问被拒绝',
    rateLimit: '请求过多。请稍候。',
  },
};

export default zh;
