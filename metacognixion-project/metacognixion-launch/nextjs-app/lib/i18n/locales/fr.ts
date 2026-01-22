// =============================================================================
// FILE: lib/i18n/locales/fr.ts
// French Translations
// =============================================================================

import { Translations } from './en';

const fr: Translations = {
  meta: {
    siteName: 'MetaCognixion',
    tagline: 'Exécution Mondiale. Commandement Américain.',
    description: 'Développement IA entreprise, solutions blockchain, simulation XR et services de reprise de projets en urgence.',
  },

  common: {
    loading: 'Chargement...',
    error: 'Une erreur est survenue',
    retry: 'Réessayer',
    cancel: 'Annuler',
    confirm: 'Confirmer',
    save: 'Enregistrer',
    delete: 'Supprimer',
    edit: 'Modifier',
    close: 'Fermer',
    back: 'Retour',
    next: 'Suivant',
    submit: 'Soumettre',
    search: 'Rechercher',
    filter: 'Filtrer',
    export: 'Exporter',
    viewAll: 'Voir tout',
    learnMore: 'En savoir plus',
    getStarted: 'Commencer',
    contactUs: 'Nous contacter',
    yes: 'Oui',
    no: 'Non',
  },

  nav: {
    home: 'Accueil',
    services: 'Services',
    industries: 'Industries',
    about: 'À propos',
    contact: 'Contact',
    blog: 'Blog',
    careers: 'Carrières',
    emergency: 'Reprise d\'Urgence',
    government: 'Services Gouvernementaux',
  },

  atlas: {
    title: 'Atlas',
    subtitle: 'Assistant IA',
    online: 'En ligne',
    offline: 'Hors ligne',
    typing: 'Atlas écrit...',
    placeholder: 'Tapez votre message...',
    send: 'Envoyer',
    voiceCall: 'Appel vocal',
    
    welcome: 'Bonjour ! Je suis Atlas de MetaCognixion. Comment puis-je vous aider aujourd\'hui ?',
    welcomeBack: 'Bienvenue ! Comment puis-je vous assister ?',
    
    quickReplies: {
      emergency: '🚨 Reprise d\'Urgence',
      newProject: '🚀 Nouveau Projet',
      government: '🏛️ Gouvernement',
      pricing: '💰 Tarifs',
      schedule: '📅 Planifier un Appel',
    },
    
    askEmail: 'Quelle est votre adresse e-mail ?',
    askPhone: 'Quel est le meilleur numéro pour vous joindre ?',
    askCompany: 'Quelle entreprise représentez-vous ?',
    askProject: 'Parlez-moi de votre projet.',
    askTimeline: 'Quel est votre délai pour ce projet ?',
    askBudget: 'Avez-vous une fourchette budgétaire en tête ?',
    
    thankYou: 'Merci pour ces informations.',
    gotIt: 'Compris !',
    understood: 'Je comprends.',
    
    availableSlots: 'Voici les prochains créneaux disponibles :',
    bookingConfirmed: 'Votre réunion a été planifiée !',
    bookingFailed: 'Impossible de réserver pour le moment. Veuillez réessayer.',
    
    connectionError: 'Problème de connexion. Vérifiez votre internet et réessayez.',
    generalError: 'Je m\'excuse, mais j\'ai rencontré un problème. Veuillez réessayer.',
  },

  services: {
    title: 'Nos Services',
    subtitle: 'Solutions technologiques de bout en bout',
    
    aiDevelopment: {
      title: 'Développement IA',
      description: 'Agents IA personnalisés, modèles d\'apprentissage automatique et solutions d\'automatisation intelligente.',
    },
    blockchain: {
      title: 'Blockchain & Web3',
      description: 'Contrats intelligents, plateformes DeFi et solutions blockchain entreprise.',
    },
    xrSimulation: {
      title: 'XR & Simulation',
      description: 'Formation en réalité virtuelle, applications AR et jumeaux numériques.',
    },
    lmsXr: {
      title: 'LMS & Formation XR',
      description: 'Systèmes de gestion de l\'apprentissage immersif avec intégration VR/AR.',
    },
    saas: {
      title: 'Plateformes SaaS',
      description: 'Solutions logicielles en tant que service évolutives pour les entreprises.',
    },
    takeover: {
      title: 'Reprise d\'Urgence',
      description: 'Sauvez les projets en difficulté avec notre équipe d\'intervention rapide.',
    },
    customSoftware: {
      title: 'Logiciel Sur Mesure',
      description: 'Applications entreprise personnalisées selon vos besoins.',
    },
  },

  industries: {
    title: 'Industries Servies',
    government: 'Gouvernement & Défense',
    education: 'Éducation',
    enterprise: 'Entreprise',
    healthcare: 'Santé',
    finance: 'Finance',
    retail: 'Commerce',
  },

  leadTypes: {
    emergency: 'Urgence',
    government: 'Gouvernement',
    standard: 'Standard',
  },

  leadStatus: {
    new: 'Nouveau',
    qualified: 'Qualifié',
    contacted: 'Contacté',
    meetingScheduled: 'Réunion Planifiée',
    proposalSent: 'Proposition Envoyée',
    won: 'Gagné',
    lost: 'Perdu',
  },

  timeline: {
    immediate: 'Immédiat (72 heures)',
    urgent: 'Urgent (7 jours)',
    standard: 'Standard (14 jours)',
    flexible: 'Flexible (30 jours)',
    planning: 'Planification (60+ jours)',
  },

  admin: {
    title: 'Centre de Commande',
    dashboard: 'Tableau de Bord',
    leads: 'Prospects',
    conversations: 'Conversations',
    bookings: 'Réservations',
    analytics: 'Analytiques',
    settings: 'Paramètres',
    security: 'Sécurité',
    
    totalLeads: 'Total des Prospects',
    todayLeads: 'Prospects du Jour',
    weekLeads: 'Cette Semaine',
    conversionRate: 'Taux de Conversion',
    activeConversations: 'Conversations Actives',
    upcomingBookings: 'Réservations à Venir',
    
    newLead: 'Nouveau Prospect',
    exportData: 'Exporter les Données',
    viewDetails: 'Voir les Détails',
    
    allStatuses: 'Tous les Statuts',
    allTypes: 'Tous les Types',
    dateRange: 'Plage de Dates',
  },

  forms: {
    firstName: 'Prénom',
    lastName: 'Nom',
    email: 'Adresse E-mail',
    phone: 'Téléphone',
    company: 'Entreprise',
    jobTitle: 'Poste',
    message: 'Message',
    projectDescription: 'Description du Projet',
    budget: 'Fourchette Budgétaire',
    timeline: 'Délai',
    required: 'Requis',
    optional: 'Optionnel',
    
    invalidEmail: 'Veuillez entrer une adresse e-mail valide',
    invalidPhone: 'Veuillez entrer un numéro de téléphone valide',
  },

  booking: {
    scheduleCall: 'Planifier un Appel',
    selectTime: 'Sélectionnez un créneau',
    confirmBooking: 'Confirmer la Réservation',
    meetingType: 'Type de Réunion',
    duration: 'Durée',
    timezone: 'Fuseau Horaire',
    
    types: {
      discovery: 'Appel Découverte',
      emergency: 'Consultation d\'Urgence',
      government: 'Briefing Gouvernemental',
    },
  },

  footer: {
    tagline: 'Exécution Mondiale. Commandement Américain.',
    copyright: '© 2024 MetaCognixion. Tous droits réservés.',
    privacy: 'Politique de Confidentialité',
    terms: 'Conditions d\'Utilisation',
    contact: 'Contact',
  },

  errors: {
    404: 'Page non trouvée',
    500: 'Erreur serveur',
    unauthorized: 'Accès non autorisé',
    forbidden: 'Accès refusé',
    rateLimit: 'Trop de requêtes. Veuillez patienter un moment.',
  },
};

export default fr;
