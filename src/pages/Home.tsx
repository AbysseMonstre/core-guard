import { Link } from 'react-router-dom';
import { Shield, Server, Users, CheckCircle, ArrowRight, Building2, Factory, Radio, Landmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ServiceCard, FeatureCard, DomainCard } from '@/components/Cards';
import { ROUTE_PATHS } from '@/lib/index';
import { services, domains } from '@/data/index';
import { IMAGES } from '@/assets/images';

export default function Home() {
  const mainServices = services.filter(s => s.category === 'pca' || s.category === 'pra');
  const mainDomains = domains.slice(0, 4);

  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Expertise Reconnue',
      description: 'Plus de 20 ans d\'expérience dans la continuité d\'activité et la reprise après sinistre',
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Conformité Réglementaire',
      description: 'Respect des normes Bâle II, CRBF, Solvency II, ISO 27001 et BS 25999-1',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Accompagnement Complet',
      description: 'De l\'analyse des risques à la mise en œuvre opérationnelle et au transfert de compétences',
    },
  ];

  const domainIcons: Record<string, React.ReactNode> = {
    'banking': <Building2 className="w-8 h-8" />,
    'industry': <Factory className="w-8 h-8" />,
    'telecom': <Radio className="w-8 h-8" />,
    'public': <Landmark className="w-8 h-8" />,
  };

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.DATACENTER_2}
            alt="Data Center Infrastructure"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <Shield className="w-4 h-4" />
              <span>Solutions PCA & PRA Clés en Main</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Garantissez la
              <span className="block text-primary mt-2">Continuité de Votre Activité</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Core Guard accompagne les entreprises bancaires, industrielles, télécoms et du service public dans la mise en place de solutions de continuité d'activité et de reprise après sinistre.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild size="lg" className="text-lg px-8">
                <Link to={ROUTE_PATHS.CONTACT}>
                  Demander une Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8">
                <Link to={ROUTE_PATHS.SERVICES}>Découvrir Nos Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Nos Services Principaux</h2>
            <p className="text-xl text-muted-foreground">
              Des solutions complètes pour assurer la continuité de vos activités critiques
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {mainServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to={ROUTE_PATHS.SERVICES}>
                Voir Tous Nos Services
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src={IMAGES.SECURITY_1}
            alt="Security Infrastructure"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Notre Mission</h2>
              <p className="text-xl text-muted-foreground">
                Accompagner nos clients dans la mise en place de solutions PCA & PRA performantes et conformes
              </p>
            </div>

            <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12 shadow-lg">
              <div className="space-y-6 text-lg">
                <p className="text-foreground leading-relaxed">
                  Core Guard accompagne les clients <strong>bancaires</strong>, <strong>industriels</strong>, <strong>opérateurs de télécommunication</strong> et <strong>organismes du service public</strong> pour leur proposer des solutions PCA & PRA « clés en main » partout où ils sont présents.
                </p>

                <div className="grid md:grid-cols-2 gap-6 pt-6">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-primary flex items-center gap-2">
                      <Server className="w-5 h-5" />
                      Volet Fonctionnel PCA
                    </h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Analyse des risques et BIA</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Stratégies de continuité métier</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Documentation et procédures</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-primary flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Volet Technique PRA
                    </h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Architectures haute disponibilité</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Solutions de réplication</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Tests et maintien opérationnel</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Pourquoi Choisir Core Guard</h2>
            <p className="text-xl text-muted-foreground">
              Une expertise reconnue au service de votre continuité d'activité
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Nos Domaines d'Expertise</h2>
            <p className="text-xl text-muted-foreground">
              Une expérience sectorielle approfondie pour répondre à vos enjeux spécifiques
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {mainDomains.map((domain) => (
              <DomainCard
                key={domain.id}
                icon={domainIcons[domain.id]}
                title={domain.name}
                items={domain.sectors.slice(0, 3)}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to={ROUTE_PATHS.DOMAINS}>
                Découvrir Tous Nos Domaines
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              Prêt à Sécuriser Votre Continuité d'Activité ?
            </h2>
            <p className="text-xl opacity-90">
              Contactez nos experts pour une consultation personnalisée et découvrez comment Core Guard peut vous accompagner dans votre démarche PCA/PRA.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild size="lg" variant="secondary" className="text-lg px-8">
                <Link to={ROUTE_PATHS.CONTACT}>
                  Demander un Devis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                <Link to={ROUTE_PATHS.ABOUT}>En Savoir Plus</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}