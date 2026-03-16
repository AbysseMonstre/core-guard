import { Building2, Factory, Radio, Landmark } from 'lucide-react';
import { domains } from '@/data/index';
import { DomainCard } from '@/components/Cards';
import { IMAGES } from '@/assets/images';

const iconMap = {
  'building-2': Building2,
  'factory': Factory,
  'radio': Radio,
  'landmark': Landmark,
};

export default function Domains() {
  return (
    <div className="min-h-screen">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.HERO_BG_1}
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 tracking-tight">
              Nos Domaines d'Intervention
            </h1>
            <p className="text-xl text-muted-foreground">
              Core Guard accompagne les organisations de tous secteurs dans la mise en place de leurs dispositifs de continuité et de reprise d'activité
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {domains.map((domain) => {
              const IconComponent = iconMap[domain.icon as keyof typeof iconMap];
              return (
                <DomainCard
                  key={domain.id}
                  icon={IconComponent ? <IconComponent className="w-8 h-8" /> : null}
                  title={domain.name}
                  items={domain.sectors}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Expertise Sectorielle
            </h2>

            <div className="space-y-12">
              <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-2">Banques et Assurances</h3>
                    <p className="text-muted-foreground">
                      Conformité réglementaire Bâle II, CRBF, Solvency II
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">
                      Expertise approfondie des exigences réglementaires spécifiques au secteur financier
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">
                      Accompagnement dans la mise en conformité avec les décrets CRBF 97-02 et 2004-02
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">
                      Solutions PCA/PRA adaptées aux contraintes de disponibilité bancaire
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <Factory className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-2">Industries</h3>
                    <p className="text-muted-foreground">
                      Continuité des processus de production critiques
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">
                      Analyse des chaînes de production et identification des points critiques
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">
                      Solutions de continuité adaptées aux environnements industriels
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">
                      Intégration avec les systèmes SCADA et de contrôle industriel
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <Radio className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-2">Télécommunications</h3>
                    <p className="text-muted-foreground">
                      Haute disponibilité des infrastructures réseau
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">
                      Expertise en architectures NGN, IMS, SIP et VOIP
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">
                      Solutions de redondance et de basculement pour opérateurs télécoms
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">
                      Garantie de continuité des services critiques de communication
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <Landmark className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-2">Service Public</h3>
                    <p className="text-muted-foreground">
                      Continuité des services essentiels aux citoyens
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">
                      Conformité avec les directives SAIV et DNS pour les infrastructures vitales
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">
                      Accompagnement des collectivités et établissements publics
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                    <p className="text-muted-foreground">
                      Solutions adaptées aux contraintes budgétaires du secteur public
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Une Approche Transversale
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Quelle que soit votre industrie, Core Guard apporte une expertise reconnue en continuité d'activité et reprise après sinistre. Notre approche pragmatique et opérationnelle s'adapte aux spécificités de chaque secteur.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="text-4xl font-bold text-primary mb-2">20+</div>
                <div className="text-sm text-muted-foreground">Années d'expérience</div>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="text-4xl font-bold text-primary mb-2">4</div>
                <div className="text-sm text-muted-foreground">Secteurs d'activité</div>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground">Conformité réglementaire</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
