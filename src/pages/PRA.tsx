import { Shield, Server, Database, Network, Activity, CheckCircle2, Clock, Zap, RefreshCw, FileCheck, AlertTriangle, TrendingUp } from 'lucide-react';
import { SERVICE_LEVELS, PDCA_CYCLE } from '@/lib/index';
import { praComponents } from '@/data/index';
import { FeatureCard } from '@/components/Cards';
import { IMAGES } from '@/assets/images';

export default function PRA() {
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
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Server className="w-4 h-4" />
              <span className="text-sm font-medium">Plan de Reprise d'Activité</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              PRA : Garantir la Continuité Technique
            </h1>
            <p className="text-xl text-muted-foreground">
              Solutions techniques de haute disponibilité et de reprise d'activité pour assurer la résilience de vos systèmes d'information
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Architectures Techniques de Secours</h2>
            <p className="text-lg text-muted-foreground">
              Conception et mise en œuvre d'infrastructures techniques garantissant la haute disponibilité et la reprise rapide de vos systèmes critiques
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Haute Disponibilité"
              description="Architectures redondantes garantissant la continuité de service avec des taux de disponibilité jusqu'à 99.99%"
            />
            <FeatureCard
              icon={<Database className="w-8 h-8" />}
              title="Réplication des Données"
              description="Solutions de réplication synchrone et asynchrone pour protéger vos données critiques"
            />
            <FeatureCard
              icon={<Network className="w-8 h-8" />}
              title="Infrastructure Redondante"
              description="Duplication complète des infrastructures réseau, serveurs et stockage"
            />
            <FeatureCard
              icon={<Activity className="w-8 h-8" />}
              title="Monitoring 24/7"
              description="Supervision continue des systèmes avec alerting automatique et intervention rapide"
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Basculement Automatique"
              description="Mécanismes de failover automatique pour minimiser les temps d'interruption"
            />
            <FeatureCard
              icon={<RefreshCw className="w-8 h-8" />}
              title="Tests Réguliers"
              description="Planification et exécution de tests de basculement pour valider l'efficacité du dispositif"
            />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Trois Niveaux de Service</h2>
            <p className="text-lg text-muted-foreground">
              Des solutions adaptées à vos besoins de continuité, de la haute disponibilité au secours à froid
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {SERVICE_LEVELS.map((level) => (
              <div
                key={level.type}
                className="bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      level.type === 'or'
                        ? 'bg-yellow-500/10 text-yellow-600'
                        : level.type === 'argent'
                        ? 'bg-gray-400/10 text-gray-600'
                        : 'bg-orange-500/10 text-orange-600'
                    }`}
                  >
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{level.name}</h3>
                    <p className="text-sm text-muted-foreground">{level.description}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-sm text-muted-foreground">RTO</span>
                    <span className="font-semibold">{level.rto}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-sm text-muted-foreground">RPO</span>
                    <span className="font-semibold">{level.rpo}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-sm text-muted-foreground">Disponibilité</span>
                    <span className="font-semibold">{level.availability}</span>
                  </div>
                </div>

                <ul className="space-y-3">
                  {level.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Composants du PRA</h2>
            <p className="text-lg text-muted-foreground">
              Une approche complète couvrant tous les aspects techniques de la reprise d'activité
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {praComponents.map((component) => (
              <div
                key={component.id}
                className="bg-card rounded-2xl p-6 border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    {component.id === 'infrastructure' && <Server className="w-5 h-5 text-primary" />}
                    {component.id === 'replication' && <Database className="w-5 h-5 text-primary" />}
                    {component.id === 'monitoring' && <Activity className="w-5 h-5 text-primary" />}
                    {component.id === 'procedures' && <FileCheck className="w-5 h-5 text-primary" />}
                    {component.id === 'testing' && <CheckCircle2 className="w-5 h-5 text-primary" />}
                  </div>
                  <h3 className="text-lg font-bold">{component.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{component.description}</p>
                <ul className="space-y-2">
                  {component.elements.map((element, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                      <span className="text-sm">{element}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Cycle PDCA</h2>
            <p className="text-lg text-muted-foreground">
              Une démarche d'amélioration continue pour garantir l'efficacité et l'évolution de votre PRA
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {PDCA_CYCLE.map((phase, index) => (
              <div
                key={phase.phase}
                className="bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="text-xl font-bold text-primary">{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{phase.phase}</h3>
                    <p className="text-muted-foreground">{phase.description}</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {phase.activities.map((activity, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Maintien en Condition Opérationnelle</h2>
            <p className="text-lg text-muted-foreground">
              Un dispositif vivant qui nécessite une maintenance continue et des tests réguliers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-card rounded-xl p-6 border border-border text-center">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <RefreshCw className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Mises à Jour</h3>
              <p className="text-sm text-muted-foreground">Actualisation régulière des procédures et configurations</p>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border text-center">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Tests Planifiés</h3>
              <p className="text-sm text-muted-foreground">Exercices de basculement selon un calendrier défini</p>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border text-center">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Audits</h3>
              <p className="text-sm text-muted-foreground">Vérifications périodiques de conformité et d'efficacité</p>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border text-center">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Amélioration</h3>
              <p className="text-sm text-muted-foreground">Optimisation continue basée sur les retours d'expérience</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 rounded-3xl p-12 border border-primary/20">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-4">Besoin d'une Solution PRA ?</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Nos experts vous accompagnent dans la conception et la mise en œuvre de votre infrastructure de secours
                </p>
                <a
                  href="#/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
                >
                  Demander une Consultation
                  <CheckCircle2 className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}