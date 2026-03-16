import { Shield, FileText, Scale, CheckCircle2, AlertTriangle } from 'lucide-react';
import { regulations } from '@/data/index';
import { RegulationCard } from '@/components/Cards';
import { IMAGES } from '@/assets/images';

export default function Regulatory() {
  return (
    <div className="min-h-screen">
      <section className="relative py-24 overflow-hidden">
        <div className="hero-background">
          <img
            src={IMAGES.SECURITY_1}
            alt="Cadre réglementaire"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="hero-overlay" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Scale className="w-4 h-4" />
              <span className="text-sm font-medium">Conformité Réglementaire</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Cadre Réglementaire
            </h1>
            <p className="text-xl text-muted-foreground">
              Les obligations légales et réglementaires en matière de continuité d'activité pour les établissements financiers et les infrastructures critiques.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Un Cadre Réglementaire Exigeant
            </h2>
            <p className="text-lg text-muted-foreground">
              Les établissements financiers, les opérateurs d'importance vitale et les infrastructures critiques sont soumis à des obligations strictes en matière de continuité d'activité et de gestion des risques opérationnels.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Protection des Activités</h3>
              <p className="text-muted-foreground">
                Garantir la continuité des services essentiels et protéger les intérêts des clients et des parties prenantes.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <FileText className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Documentation Obligatoire</h3>
              <p className="text-muted-foreground">
                Plans documentés, cohérents et régulièrement testés conformément aux exigences réglementaires.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-6">
                <AlertTriangle className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Sanctions Possibles</h3>
              <p className="text-muted-foreground">
                Non-conformité exposant à des sanctions administratives, financières et à des risques réputationnels.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Principales Réglementations
            </h2>
            <p className="text-lg text-muted-foreground">
              Un ensemble de textes réglementaires et de normes internationales encadrant la continuité d'activité et la gestion des risques opérationnels.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {regulations.map((regulation) => (
              <RegulationCard key={regulation.id} regulation={regulation} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl p-12 shadow-sm border border-border">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-4">
                    Exigences Communes
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Malgré leurs spécificités, ces réglementations partagent des exigences fondamentales en matière de continuité d'activité.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Analyse des Risques</h4>
                      <p className="text-sm text-muted-foreground">
                        Identification et évaluation des menaces pesant sur l'activité
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Bilan d'Impact (BIA)</h4>
                      <p className="text-sm text-muted-foreground">
                        Évaluation des impacts d'une interruption sur les activités critiques
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Plans Documentés</h4>
                      <p className="text-sm text-muted-foreground">
                        PCA et PRA formalisés, cohérents et maintenus à jour
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Stratégies de Continuité</h4>
                      <p className="text-sm text-muted-foreground">
                        Solutions techniques et organisationnelles de secours
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Tests Réguliers</h4>
                      <p className="text-sm text-muted-foreground">
                        Validation périodique de l'efficacité des dispositifs
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Gouvernance</h4>
                      <p className="text-sm text-muted-foreground">
                        Organisation de crise et responsabilités définies
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Amélioration Continue</h4>
                      <p className="text-sm text-muted-foreground">
                        Retour d'expérience et mise à jour des dispositifs
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Reporting</h4>
                      <p className="text-sm text-muted-foreground">
                        Communication aux autorités de contrôle et de supervision
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 rounded-2xl p-12 border border-primary/20">
              <h2 className="text-3xl font-bold mb-6">
                Notre Expertise en Conformité Réglementaire
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Core Guard vous accompagne dans la mise en conformité avec l'ensemble des exigences réglementaires applicables à votre secteur d'activité.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Audit de Conformité</h4>
                    <p className="text-sm text-muted-foreground">
                      Évaluation de votre niveau de conformité aux exigences réglementaires
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Plan d'Actions</h4>
                    <p className="text-sm text-muted-foreground">
                      Feuille de route pour atteindre et maintenir la conformité
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Documentation</h4>
                    <p className="text-sm text-muted-foreground">
                      Rédaction des plans et procédures conformes aux standards
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Accompagnement</h4>
                    <p className="text-sm text-muted-foreground">
                      Support continu pour maintenir la conformité dans le temps
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#/contact"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                >
                  Demander un Audit
                </a>
                <a
                  href="#/notre-metier"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-secondary text-secondary-foreground font-medium hover:bg-secondary/80 transition-colors"
                >
                  Découvrir Nos Services
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
