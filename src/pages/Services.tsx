import { motion } from 'framer-motion';
import { ClipboardList, Server, Users, Target, CheckCircle2, ArrowRight } from 'lucide-react';
import { ServiceCard, FeatureCard } from '@/components/Cards';
import { services } from '@/data/index';
import { ROUTE_PATHS } from '@/lib/index';
import { Link } from 'react-router-dom';
import { IMAGES } from '@/assets/images';

const iconMap = {
  'clipboard-list': ClipboardList,
  'server': Server,
  'users': Users,
};

const commitmentFeatures = [
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Excellence Opérationnelle',
    description: 'Démarche rigoureuse et méthodique pour garantir la performance de vos dispositifs de continuité',
  },
  {
    icon: <CheckCircle2 className="w-6 h-6" />,
    title: 'Pragmatisme',
    description: 'Solutions adaptées à votre contexte, vos contraintes et vos objectifs métier',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Transfert de Compétences',
    description: 'Accompagnement et formation de vos équipes pour une autonomie durable',
  },
];

export default function Services() {
  return (
    <div className="min-h-screen">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.DATACENTER_1}
            alt="Infrastructure technique"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Notre Métier
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Core Guard intervient sur trois secteurs d'activité complémentaires pour garantir la continuité et la performance de vos systèmes critiques
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Nos Trois Secteurs d'Activité</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Une expertise complète couvrant les aspects fonctionnels, techniques et organisationnels de la continuité d'activité
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <ServiceCard service={service} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-card border border-border rounded-2xl p-12 shadow-lg">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold">Notre Engagement</h2>
              </div>

              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Core Guard s'engage au service de la performance de vos dispositifs de continuité. Notre approche combine rigueur méthodologique, expertise technique et pragmatisme opérationnel pour vous garantir des solutions adaptées et efficaces.
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                {commitmentFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <FeatureCard
                      icon={feature.icon}
                      title={feature.title}
                      description={feature.description}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 border border-primary/20 rounded-2xl p-12">
              <h2 className="text-3xl font-bold mb-6">Une Approche Globale</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Notre métier s'articule autour d'une vision complète de la continuité d'activité, intégrant les dimensions fonctionnelles, techniques et organisationnelles. Nous accompagnons nos clients de l'analyse initiale jusqu'à la mise en œuvre opérationnelle et le maintien en condition.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Ingénierie Fonctionnelle</h3>
                    <p className="text-muted-foreground">
                      Analyse métier, identification des activités critiques, définition des stratégies de continuité
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Ingénierie Technique</h3>
                    <p className="text-muted-foreground">
                      Architecture de secours, réplication, haute disponibilité, tests de basculement
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Assistance et Conseil</h3>
                    <p className="text-muted-foreground">
                      Pilotage de projets, expertise en régie, audit, transfert de compétences
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold mb-6">Découvrez Nos Solutions</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Explorez en détail nos offres PCA et PRA pour comprendre comment nous pouvons vous accompagner
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <Link to={ROUTE_PATHS.PCA}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-card border border-border rounded-xl p-8 text-left hover:border-primary/50 transition-all group"
                >
                  <ClipboardList className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Plan de Continuité d'Activité</h3>
                  <p className="text-muted-foreground mb-4">
                    Découvrez notre approche fonctionnelle du PCA
                  </p>
                  <div className="flex items-center gap-2 text-primary group-hover:gap-3 transition-all">
                    <span className="font-medium">En savoir plus</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </motion.div>
              </Link>

              <Link to={ROUTE_PATHS.PRA}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-card border border-border rounded-xl p-8 text-left hover:border-primary/50 transition-all group"
                >
                  <Server className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Plan de Reprise d'Activité</h3>
                  <p className="text-muted-foreground mb-4">
                    Explorez nos solutions techniques de PRA
                  </p>
                  <div className="flex items-center gap-2 text-primary group-hover:gap-3 transition-all">
                    <span className="font-medium">En savoir plus</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}