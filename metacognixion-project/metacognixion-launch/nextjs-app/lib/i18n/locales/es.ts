// =============================================================================
// FILE: lib/i18n/locales/es.ts
// Spanish Translations
// =============================================================================

import { Translations } from './en';

const es: Translations = {
  meta: {
    siteName: 'MetaCognixion',
    tagline: 'Ejecución Global. Comando Americano.',
    description: 'Desarrollo empresarial de IA, soluciones blockchain, simulación XR y servicios de rescate de proyectos.',
  },

  common: {
    loading: 'Cargando...',
    error: 'Ocurrió un error',
    retry: 'Intentar de nuevo',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    save: 'Guardar',
    delete: 'Eliminar',
    edit: 'Editar',
    close: 'Cerrar',
    back: 'Atrás',
    next: 'Siguiente',
    submit: 'Enviar',
    search: 'Buscar',
    filter: 'Filtrar',
    export: 'Exportar',
    viewAll: 'Ver todo',
    learnMore: 'Más información',
    getStarted: 'Comenzar',
    contactUs: 'Contáctenos',
    yes: 'Sí',
    no: 'No',
  },

  nav: {
    home: 'Inicio',
    services: 'Servicios',
    industries: 'Industrias',
    about: 'Nosotros',
    contact: 'Contacto',
    blog: 'Blog',
    careers: 'Carreras',
    emergency: 'Rescate de Emergencia',
    government: 'Servicios Gubernamentales',
  },

  atlas: {
    title: 'Atlas',
    subtitle: 'Asistente IA',
    online: 'En línea',
    offline: 'Desconectado',
    typing: 'Atlas está escribiendo...',
    placeholder: 'Escribe tu mensaje...',
    send: 'Enviar',
    voiceCall: 'Llamada de voz',
    
    welcome: '¡Hola! Soy Atlas de MetaCognixion. ¿Cómo puedo ayudarte hoy?',
    welcomeBack: '¡Bienvenido de nuevo! ¿En qué puedo asistirte?',
    
    quickReplies: {
      emergency: '🚨 Rescate de Emergencia',
      newProject: '🚀 Nuevo Proyecto',
      government: '🏛️ Gobierno',
      pricing: '💰 Precios',
      schedule: '📅 Agendar Llamada',
    },
    
    askEmail: '¿Cuál es tu correo electrónico?',
    askPhone: '¿Cuál es el mejor número para contactarte?',
    askCompany: '¿Qué empresa representas?',
    askProject: 'Cuéntame sobre tu proyecto.',
    askTimeline: '¿Cuál es el plazo de tu proyecto?',
    askBudget: '¿Tienes un rango de presupuesto en mente?',
    
    thankYou: 'Gracias por esa información.',
    gotIt: '¡Entendido!',
    understood: 'Comprendo.',
    
    availableSlots: 'Estos son los próximos horarios disponibles:',
    bookingConfirmed: '¡Tu reunión ha sido agendada!',
    bookingFailed: 'No se pudo agendar en este momento. Por favor intenta de nuevo.',
    
    connectionError: 'Problema de conexión. Verifica tu internet e intenta de nuevo.',
    generalError: 'Me disculpo, pero encontré un problema. Por favor intenta de nuevo.',
  },

  services: {
    title: 'Nuestros Servicios',
    subtitle: 'Soluciones tecnológicas de extremo a extremo',
    
    aiDevelopment: {
      title: 'Desarrollo de IA',
      description: 'Agentes de IA personalizados, modelos de aprendizaje automático y soluciones de automatización inteligente.',
    },
    blockchain: {
      title: 'Blockchain & Web3',
      description: 'Contratos inteligentes, plataformas DeFi y soluciones blockchain empresariales.',
    },
    xrSimulation: {
      title: 'XR & Simulación',
      description: 'Entrenamiento en realidad virtual, aplicaciones AR y gemelos digitales.',
    },
    lmsXr: {
      title: 'LMS & Capacitación XR',
      description: 'Sistemas de gestión de aprendizaje inmersivo con integración VR/AR.',
    },
    saas: {
      title: 'Plataformas SaaS',
      description: 'Soluciones de software como servicio escalables para empresas.',
    },
    takeover: {
      title: 'Rescate de Emergencia',
      description: 'Rescatamos proyectos fallidos con nuestro equipo de intervención rápida.',
    },
    customSoftware: {
      title: 'Software Personalizado',
      description: 'Aplicaciones empresariales a medida para tus necesidades.',
    },
  },

  industries: {
    title: 'Industrias que Servimos',
    government: 'Gobierno y Defensa',
    education: 'Educación',
    enterprise: 'Empresas',
    healthcare: 'Salud',
    finance: 'Finanzas',
    retail: 'Retail',
  },

  leadTypes: {
    emergency: 'Emergencia',
    government: 'Gobierno',
    standard: 'Estándar',
  },

  leadStatus: {
    new: 'Nuevo',
    qualified: 'Calificado',
    contacted: 'Contactado',
    meetingScheduled: 'Reunión Agendada',
    proposalSent: 'Propuesta Enviada',
    won: 'Ganado',
    lost: 'Perdido',
  },

  timeline: {
    immediate: 'Inmediato (72 horas)',
    urgent: 'Urgente (7 días)',
    standard: 'Estándar (14 días)',
    flexible: 'Flexible (30 días)',
    planning: 'Planificación (60+ días)',
  },

  admin: {
    title: 'Centro de Comando',
    dashboard: 'Panel',
    leads: 'Prospectos',
    conversations: 'Conversaciones',
    bookings: 'Reservas',
    analytics: 'Analíticas',
    settings: 'Configuración',
    security: 'Seguridad',
    
    totalLeads: 'Total de Prospectos',
    todayLeads: 'Prospectos de Hoy',
    weekLeads: 'Esta Semana',
    conversionRate: 'Tasa de Conversión',
    activeConversations: 'Conversaciones Activas',
    upcomingBookings: 'Próximas Reservas',
    
    newLead: 'Nuevo Prospecto',
    exportData: 'Exportar Datos',
    viewDetails: 'Ver Detalles',
    
    allStatuses: 'Todos los Estados',
    allTypes: 'Todos los Tipos',
    dateRange: 'Rango de Fechas',
  },

  forms: {
    firstName: 'Nombre',
    lastName: 'Apellido',
    email: 'Correo Electrónico',
    phone: 'Teléfono',
    company: 'Empresa',
    jobTitle: 'Cargo',
    message: 'Mensaje',
    projectDescription: 'Descripción del Proyecto',
    budget: 'Rango de Presupuesto',
    timeline: 'Plazo',
    required: 'Requerido',
    optional: 'Opcional',
    
    invalidEmail: 'Por favor ingresa un correo válido',
    invalidPhone: 'Por favor ingresa un teléfono válido',
  },

  booking: {
    scheduleCall: 'Agendar una Llamada',
    selectTime: 'Selecciona un horario',
    confirmBooking: 'Confirmar Reserva',
    meetingType: 'Tipo de Reunión',
    duration: 'Duración',
    timezone: 'Zona Horaria',
    
    types: {
      discovery: 'Llamada de Descubrimiento',
      emergency: 'Consulta de Emergencia',
      government: 'Sesión Gubernamental',
    },
  },

  footer: {
    tagline: 'Ejecución Global. Comando Americano.',
    copyright: '© 2024 MetaCognixion. Todos los derechos reservados.',
    privacy: 'Política de Privacidad',
    terms: 'Términos de Servicio',
    contact: 'Contacto',
  },

  errors: {
    404: 'Página no encontrada',
    500: 'Error del servidor',
    unauthorized: 'Acceso no autorizado',
    forbidden: 'Acceso denegado',
    rateLimit: 'Demasiadas solicitudes. Por favor espera un momento.',
  },
};

export default es;
