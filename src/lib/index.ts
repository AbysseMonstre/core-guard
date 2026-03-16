export const ROUTE_PATHS = {
  HOME: '/',
  ABOUT: '/qui-sommes-nous',
  SERVICES: '/notre-metier',
  MISSION: '/notre-mission',
  PCA: '/pca',
  PRA: '/pra',
  REGULATORY: '/cadre-reglementaire',
  LEGAL: '/cadre-juridique',
  TEAM: '/notre-equipe',
  DOMAINS: '/nos-domaines',
  CONTACT: '/contact',
} as const;

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  category: 'pca' | 'pra' | 'consulting';
}

export interface ServiceLevel {
  name: string;
  type: 'or' | 'argent' | 'bronze';
  description: string;
  rto: string;
  rpo: string;
  availability: string;
  features: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  expertise: string[];
  description: string;
}

export interface Domain {
  id: string;
  name: string;
  icon: string;
  description: string;
  sectors: string[];
}

export interface Regulation {
  id: string;
  name: string;
  code: string;
  description: string;
  requirements: string[];
  applicableTo: string[];
}

export interface StrategicScenario {
  id: string;
  name: string;
  description: string;
  objectives: string[];
  implementation: string[];
}

export const SERVICE_LEVELS: ServiceLevel[] = [
  {
    name: 'Niveau Or',
    type: 'or',
    description: 'Secours haute disponibilité',
    rto: '< 1 heure',
    rpo: '< 15 minutes',
    availability: '99.99%',
    features: [
      'Réplication synchrone',
      'Basculement automatique',
      'Infrastructure redondante',
      'Monitoring 24/7',
      'Support prioritaire',
    ],
  },
  {
    name: 'Niveau Argent',
    type: 'argent',
    description: 'Secours à chaud',
    rto: '< 4 heures',
    rpo: '< 1 heure',
    availability: '99.9%',
    features: [
      'Réplication asynchrone',
      'Basculement semi-automatique',
      'Infrastructure partagée',
      'Monitoring en heures ouvrées',
      'Support standard',
    ],
  },
  {
    name: 'Niveau Bronze',
    type: 'bronze',
    description: 'Secours à froid',
    rto: '< 24 heures',
    rpo: '< 24 heures',
    availability: '99%',
    features: [
      'Sauvegardes régulières',
      'Basculement manuel',
      'Infrastructure de base',
      'Monitoring périodique',
      'Support différé',
    ],
  },
];

export const BIA_PHASES = [
  {
    id: 'identification',
    name: 'Identification',
    description: 'Identification des activités critiques et des ressources nécessaires',
  },
  {
    id: 'analyse',
    name: 'Analyse d\'impact',
    description: 'Évaluation des impacts financiers, opérationnels et réputationnels',
  },
  {
    id: 'dmia',
    name: 'Détermination DMIA',
    description: 'Définition de la Durée Maximale d\'Interruption Admissible',
  },
  {
    id: 'strategies',
    name: 'Stratégies',
    description: 'Élaboration des stratégies de continuité et de reprise',
  },
];

export const PDCA_CYCLE = [
  {
    phase: 'Plan',
    description: 'Planification des objectifs et processus',
    activities: [
      'Définition des objectifs PRA',
      'Analyse des risques',
      'Conception de l\'architecture',
      'Planification des ressources',
    ],
  },
  {
    phase: 'Do',
    description: 'Mise en œuvre des processus',
    activities: [
      'Déploiement de l\'infrastructure',
      'Configuration des systèmes',
      'Mise en place de la réplication',
      'Formation des équipes',
    ],
  },
  {
    phase: 'Check',
    description: 'Surveillance et mesure des résultats',
    activities: [
      'Tests de basculement',
      'Audit de conformité',
      'Mesure des performances',
      'Validation des procédures',
    ],
  },
  {
    phase: 'Act',
    description: 'Actions correctives et amélioration',
    activities: [
      'Analyse des écarts',
      'Mise à jour des procédures',
      'Optimisation des ressources',
      'Amélioration continue',
    ],
  },
];
