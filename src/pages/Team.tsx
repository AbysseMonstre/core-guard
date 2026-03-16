import { Shield, Database, Server, Network, Cog, Lock, Building2, ClipboardList } from 'lucide-react';
import { teamMembers } from '@/data/index';
import { IMAGES } from '@/assets/images';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'clipboard-list': ClipboardList,
  server: Server,
  database: Database,
  network: Network,
  cog: Cog,
  lock: Lock,
  'building-2': Building2,
  shield: Shield,
};

function getExpertiseIcon(role: string): React.ComponentType<{ className?: string }> {
  if (role.includes('Fonctionnelle')) return ClipboardList;
  if (role.includes('Stockage')) return Database;
  if (role.includes('Virtualisation')) return Server;
  if (role.includes('Données')) return Database;
  if (role.includes('Réseau')) return Network;
  if (role.includes('Exploitation')) return Cog;
  if (role.includes('Sécurité')) return Lock;
  if (role.includes('Architecture')) return Building2;
  return Shield;
}

export default function Team() {
  return (
    <div className="min-h-screen">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.TEAM_2}
            alt="Équipe Core Guard"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Notre Équipe
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Une expertise reconnue au service de votre continuité d'activité
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-16 text-center">
            <h2 className="text-3xl font-bold mb-6">Expertise Multidisciplinaire</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Core Guard réunit des experts reconnus dans tous les domaines de la continuité d'activité et de la reprise après sinistre. Notre équipe combine expertise fonctionnelle métier et maîtrise technique approfondie pour vous accompagner dans tous vos projets PCA/PRA.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {teamMembers.map((member) => {
              const IconComponent = getExpertiseIcon(member.role);
              return (
                <div
                  key={member.id}
                  className="group bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                      <p className="text-sm text-primary font-medium">{member.role}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {member.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-foreground/80 mb-3">Domaines d'expertise :</h4>
                    <ul className="space-y-2">
                      {member.expertise.map((skill, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 rounded-3xl p-12 border border-primary/20">
              <h2 className="text-3xl font-bold mb-8 text-center">Notre Approche</h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <Shield className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Plus de 20 ans d'expérience</h3>
                  <p className="text-muted-foreground">
                    Une expertise éprouvée dans les environnements les plus exigeants
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <ClipboardList className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Approche pragmatique</h3>
                  <p className="text-muted-foreground">
                    Des solutions concrètes et opérationnelles adaptées à vos besoins
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <Cog className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Transfert de compétences</h3>
                  <p className="text-muted-foreground">
                    Accompagnement et formation de vos équipes pour l'autonomie
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Expertises Techniques</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <Server className="w-6 h-6 text-primary" />
                  <h3 className="text-lg font-semibold">Systèmes & Virtualisation</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>VMware VSphere, consolidation serveurs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>Administration système Linux/Windows</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>Haute disponibilité et clustering</span>
                  </li>
                </ul>
              </div>

              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <Database className="w-6 h-6 text-primary" />
                  <h3 className="text-lg font-semibold">Stockage & Bases de Données</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>SRM, architecture SAN/NAS</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>Oracle, SQL Server, PostgreSQL</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>Réplication et sauvegarde</span>
                  </li>
                </ul>
              </div>

              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <Network className="w-6 h-6 text-primary" />
                  <h3 className="text-lg font-semibold">Réseaux & Télécoms</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>Architecture réseau et redondance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>VOIP, NGN, IMS, SIP</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>Sécurité réseau et firewall</span>
                  </li>
                </ul>
              </div>

              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <Lock className="w-6 h-6 text-primary" />
                  <h3 className="text-lg font-semibold">Sécurité & Conformité</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>Sécurité des systèmes d'information</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>ISO 27001, conformité réglementaire</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>Audit et gestion des risques</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Rejoignez nos clients</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Bénéficiez de l'expertise de nos spécialistes pour sécuriser la continuité de votre activité. Notre équipe est à votre disposition pour analyser vos besoins et vous proposer des solutions adaptées.
            </p>
            <a
              href="#/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all duration-200 hover:scale-105 shadow-lg shadow-primary/20"
            >
              Contactez nos experts
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
