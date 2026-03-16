import { Shield, Scale, FileText, AlertTriangle, Users, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { springPresets, fadeInUp, staggerContainer, staggerItem } from '@/lib/motion';

export default function Legal() {
  const legalFramework = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Garantir la continuité',
      description: 'Assurer la pérennité des activités critiques en toutes circonstances',
      points: [
        'Maintien des services essentiels',
        'Protection des actifs stratégiques',
        'Préservation de la capacité opérationnelle',
        'Continuité des relations clients',
      ],
    },
    {
      icon: <AlertTriangle className="w-8 h-8" />,
      title: 'Minimiser les impacts',
      description: 'Réduire les conséquences d\'une interruption d\'activité',
      points: [
        'Impacts financiers : pertes de revenus, coûts de reprise',
        'Impacts juridiques : non-conformité, sanctions',
        'Impacts d\'image : perte de confiance, réputation',
        'Impacts opérationnels : désorganisation, inefficacité',
      ],
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Conformité réglementaire',
      description: 'Respecter les obligations légales et sectorielles',
      points: [
        'Décrets CRBF pour les établissements financiers',
        'Directives Nationales de Sécurité (DNS)',
        'Normes ISO 27001 et BS 25999',
        'Solvency II pour les assurances',
      ],
    },
    {
      icon: <Scale className="w-8 h-8" />,
      title: 'Responsabilités civiles',
      description: 'Obligations de réparation des préjudices causés',
      points: [
        'Responsabilité contractuelle envers les clients',
        'Obligation de moyens et de résultats',
        'Indemnisation des dommages directs et indirects',
        'Responsabilité du fait des préposés',
      ],
    },
    {
      icon: <AlertTriangle className="w-8 h-8" />,
      title: 'Responsabilités pénales',
      description: 'Sanctions en cas de manquements graves',
      points: [
        'Mise en danger de la vie d\'autrui',
        'Non-respect des obligations de sécurité',
        'Défaut de surveillance ou de contrôle',
        'Responsabilité des dirigeants',
      ],
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Délégations de pouvoir',
      description: 'Organisation des responsabilités et autorités',
      points: [
        'Délégation formelle et écrite',
        'Compétence et moyens du délégataire',
        'Autorité effective et autonomie',
        'Transfert de responsabilité pénale',
      ],
    },
  ];

  const obligations = [
    {
      title: 'Obligation de prévention',
      description: 'Anticiper et identifier les risques potentiels',
      requirements: [
        'Analyse des risques exhaustive',
        'Cartographie des menaces',
        'Évaluation des vulnérabilités',
        'Mise en place de mesures préventives',
      ],
    },
    {
      title: 'Obligation de préparation',
      description: 'Élaborer et maintenir un dispositif de continuité',
      requirements: [
        'Documentation du PCA',
        'Définition des procédures',
        'Formation des équipes',
        'Allocation des ressources',
      ],
    },
    {
      title: 'Obligation de test',
      description: 'Valider régulièrement l\'efficacité du dispositif',
      requirements: [
        'Tests périodiques planifiés',
        'Exercices de simulation',
        'Validation des procédures',
        'Amélioration continue',
      ],
    },
    {
      title: 'Obligation de documentation',
      description: 'Maintenir une documentation complète et à jour',
      requirements: [
        'Plans de continuité documentés',
        'Procédures détaillées',
        'Registres de tests',
        'Rapports d\'incidents',
      ],
    },
  ];

  const consequences = [
    {
      type: 'Sanctions administratives',
      examples: [
        'Amendes et pénalités financières',
        'Suspension d\'agrément',
        'Mise en demeure',
        'Injonctions de mise en conformité',
      ],
    },
    {
      type: 'Sanctions civiles',
      examples: [
        'Dommages et intérêts',
        'Résiliation de contrats',
        'Perte de clients',
        'Actions en justice',
      ],
    },
    {
      type: 'Sanctions pénales',
      examples: [
        'Amendes pénales',
        'Peines d\'emprisonnement',
        'Interdiction de gérer',
        'Inscription au casier judiciaire',
      ],
    },
    {
      type: 'Conséquences réputationnelles',
      examples: [
        'Perte de confiance des parties prenantes',
        'Dégradation de l\'image de marque',
        'Couverture médiatique négative',
        'Baisse de la valeur boursière',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <motion.section
        className="relative py-24 overflow-hidden"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Scale className="w-4 h-4" />
              <span className="text-sm font-medium">Cadre Juridique</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Enjeux Juridiques du PCA
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Comprendre les obligations légales, les responsabilités et les conséquences juridiques liées à la mise en place d'un Plan de Continuité d'Activité
            </p>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {legalFramework.map((item, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="group relative"
              >
                <div className="h-full p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                  <p className="text-muted-foreground mb-6">{item.description}</p>
                  <ul className="space-y-3">
                    {item.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springPresets.gentle}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Obligations Légales</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Les entreprises doivent respecter un ensemble d'obligations pour garantir la continuité de leurs activités
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto"
          >
            {obligations.map((obligation, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="p-8 rounded-2xl bg-card border border-border"
              >
                <h3 className="text-2xl font-semibold mb-4">{obligation.title}</h3>
                <p className="text-muted-foreground mb-6">{obligation.description}</p>
                <ul className="space-y-3">
                  {obligation.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm">{req}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springPresets.gentle}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Conséquences du Non-Respect</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Le non-respect des obligations peut entraîner des sanctions multiples et graves
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto"
          >
            {consequences.map((consequence, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="p-8 rounded-2xl bg-destructive/5 border border-destructive/20"
              >
                <div className="flex items-center gap-3 mb-6">
                  <AlertTriangle className="w-6 h-6 text-destructive" />
                  <h3 className="text-2xl font-semibold">{consequence.type}</h3>
                </div>
                <ul className="space-y-3">
                  {consequence.examples.map((example, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 flex-shrink-0" />
                      <span className="text-sm">{example}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springPresets.gentle}
            className="max-w-4xl mx-auto"
          >
            <div className="p-12 rounded-2xl bg-card border border-border text-center">
              <Shield className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">Protégez Votre Entreprise</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Core Guard vous accompagne dans la mise en conformité juridique de votre dispositif de continuité d'activité
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="#/contact"
                  className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium hover:scale-105 transition-transform duration-200"
                >
                  Demander un Audit
                </a>
                <a
                  href="#/cadre-reglementaire"
                  className="px-8 py-4 rounded-xl bg-secondary text-secondary-foreground font-medium hover:scale-105 transition-transform duration-200"
                >
                  Cadre Réglementaire
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
