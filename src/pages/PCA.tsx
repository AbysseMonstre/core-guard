import { Shield, FileText, AlertTriangle, Target, CheckCircle, Users, Clock, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { IMAGES } from '@/assets/images';
import { BIA_PHASES, StrategicScenario } from '@/lib/index';
import { strategicScenarios, pcaPhases } from '@/data/index';
import { FeatureCard } from '@/components/Cards';
export default function PCA() {
  return <div className="min-h-screen">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={IMAGES.HERO_BG_6} alt="Plan de Continuité d'Activité" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{
          opacity: 0,
          y: 24
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">Plan de Continuité d'Activité</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              PCA : Garantir la Continuité de Votre Activité
            </h1>
            <p className="text-xl text-muted-foreground">
              Une démarche structurée pour identifier, protéger et maintenir vos activités critiques en toutes circonstances
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 24
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Qu'est-ce que le PCA ?
            </h2>
            <p className="text-lg text-muted-foreground">
              Le Plan de Continuité d'Activité est une démarche globale qui vise à garantir la survie de l'entreprise en cas de sinistre majeur. Il identifie les activités critiques, évalue les impacts d'une interruption et définit les stratégies de maintien et de reprise.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <FeatureCard icon={<Target className="w-8 h-8 text-primary" />} title="Identifier" description="Les activités critiques et les ressources essentielles à la survie de l'entreprise" />
            <FeatureCard icon={<AlertTriangle className="w-8 h-8 text-primary" />} title="Évaluer" description="Les impacts financiers, opérationnels et réputationnels d'une interruption" />
            <FeatureCard icon={<Shield className="w-8 h-8 text-primary" />} title="Protéger" description="Mettre en place des stratégies de continuité et des solutions de secours" />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 24
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Les Phases du BIA
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Le Bilan d'Impact sur l'Activité (BIA) est au cœur de la démarche PCA. Il permet d'identifier les activités critiques et de déterminer les priorités de reprise.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {BIA_PHASES.map((phase, index) => <motion.div key={phase.id} initial={{
            opacity: 0,
            y: 24
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-primary">{index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{phase.name}</h3>
                <p className="text-muted-foreground">{phase.description}</p>
              </motion.div>)}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 24
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              La DMIA : Durée Maximale d'Interruption Admissible
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              La DMIA représente le délai maximum pendant lequel une activité peut être interrompue sans mettre en péril la survie de l'entreprise. Elle est déterminée pour chaque activité critique lors du BIA.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl p-8 border border-border">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-destructive" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Critique</h3>
                  <p className="text-muted-foreground">DMIA &lt; 4 heures</p>
                  <p className="text-sm text-muted-foreground mt-2">Activités vitales nécessitant une reprise immédiate</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Important</h3>
                  <p className="text-muted-foreground">DMIA 4-24 heures</p>
                  <p className="text-sm text-muted-foreground mt-2">Activités essentielles à reprendre rapidement</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Standard</h3>
                  <p className="text-muted-foreground">DMIA &gt; 24 heures</p>
                  <p className="text-sm text-muted-foreground mt-2">Activités pouvant être différées</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 24
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Démarche PCA Complète
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Notre approche structurée couvre l'ensemble du cycle de vie du Plan de Continuité d'Activité, de l'analyse initiale aux tests de validation.
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto space-y-6">
            {pcaPhases.map((phase, index) => <motion.div key={phase.id} initial={{
            opacity: 0,
            x: -24
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} className="bg-card rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-primary">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-2">{phase.name}</h3>
                    <p className="text-muted-foreground mb-4">{phase.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {phase.deliverables.map(deliverable => <span key={deliverable} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                          {deliverable}
                        </span>)}
                    </div>
                  </div>
                </div>
              </motion.div>)}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 24
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Scénarios Stratégiques de Continuité
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Différentes stratégies peuvent être mises en œuvre selon la nature et l'ampleur du sinistre. Le choix du scénario dépend de l'analyse de risque et des contraintes métier.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {strategicScenarios.map((scenario, index) => <motion.div key={scenario.id} initial={{
            opacity: 0,
            y: 24
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{scenario.name}</h3>
                </div>
                <p className="text-muted-foreground mb-4">{scenario.description}</p>
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <Target className="w-4 h-4 text-primary" />
                      Objectifs
                    </h4>
                    <ul className="space-y-1">
                      {scenario.objectives.map(objective => <li key={objective} className="text-sm text-muted-foreground flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{objective}</span>
                        </li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary" />
                      Mise en œuvre
                    </h4>
                    <ul className="space-y-1">
                      {scenario.implementation.map(step => <li key={step} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                          <span>{step}</span>
                        </li>)}
                    </ul>
                  </div>
                </div>
              </motion.div>)}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 24
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tests et Validation du PCA
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Un PCA n'est efficace que s'il est régulièrement testé et validé. Les tests permettent de vérifier l'opérationnalité des procédures et d'identifier les points d'amélioration.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <FeatureCard icon={<FileText className="w-8 h-8 text-primary" />} title="Tests sur table" description="Validation théorique des procédures avec les équipes concernées" />
            <FeatureCard icon={<Users className="w-8 h-8 text-primary" />} title="Exercices de crise" description="Simulation de situations de crise pour tester la réactivité des équipes" />
            <FeatureCard icon={<Shield className="w-8 h-8 text-primary" />} title="Tests techniques" description="Validation des solutions de secours et des procédures de basculement" />
            <FeatureCard icon={<CheckCircle className="w-8 h-8 text-primary" />} title="Audits de conformité" description="Vérification de la conformité aux exigences réglementaires" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 24
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêts a sécuriser vos activitées et vos applications critique </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Nos experts vous accompagnent dans la mise en place d'un Plan de Continuité d'Activité adapté à vos enjeux métier et conforme aux exigences réglementaires.
            </p>
            <a href="#/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
              Contactez-nous
              <Users className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>;
}