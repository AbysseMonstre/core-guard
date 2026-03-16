import { Shield, Target, Users, Zap } from "lucide-react";
import { IMAGES } from "@/assets/images";

export default function Mission() {
  const clients = [
    {
      icon: <Shield className="w-8 h-8" />,
      name: "Banques",
      description: "Établissements financiers et institutions bancaires",
    },
    {
      icon: <Target className="w-8 h-8" />,
      name: "Industries",
      description: "Secteur industriel et manufacturier",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      name: "Télécoms",
      description: "Opérateurs de télécommunication",
    },
    {
      icon: <Users className="w-8 h-8" />,
      name: "Service Public",
      description: "Organismes et administrations publiques",
    },
  ];

  const offers = [
    {
      title: "Volet Fonctionnel PCA",
      subtitle: "Plan de Continuité d'Activité",
      description:
        "Accompagnement métier pour garantir la continuité des activités critiques",
      features: [
        "Analyse des risques et impacts métier",
        "Bilan d'Impact sur l'Activité (BIA)",
        "Identification des activités critiques",
        "Détermination de la DMIA",
        "Stratégies de continuité métier",
        "Plans de communication de crise",
        "Tests et validation des procédures",
      ],
    },
    {
      title: "Volet Technique PRA",
      subtitle: "Plan de Reprise d'Activité",
      description:
        "Solutions techniques pour assurer la reprise des systèmes d'information",
      features: [
        "Architecture haute disponibilité",
        "Réplication des données",
        "Infrastructure de secours",
        "Niveaux de service Or/Argent/Bronze",
        "Basculement automatique ou manuel",
        "Monitoring et supervision 24/7",
        "Maintien en Condition Opérationnelle",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${IMAGES.DATACENTER_6})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.3,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Notre Mission
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Accompagner nos clients dans la mise en place de solutions PCA & PRA
              clés en main, partout où ils sont présents
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Nos Clients</h2>
            <p className="text-lg text-muted-foreground">
              Nous accompagnons les acteurs majeurs de différents secteurs
              d'activité dans leur démarche de continuité et de reprise d'activité
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {clients.map((client, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl border border-border hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
              >
                <div className="text-primary mb-4">{client.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{client.name}</h3>
                <p className="text-muted-foreground">{client.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Solutions Clés en Main
            </h2>
            <p className="text-lg text-muted-foreground">
              Notre offre s'articule autour de deux volets complémentaires pour
              garantir la résilience de votre organisation
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {offers.map((offer, index) => (
              <div
                key={index}
                className="bg-card p-10 rounded-2xl border border-border"
              >
                <div className="mb-6">
                  <h3 className="text-3xl font-bold mb-2">{offer.title}</h3>
                  <p className="text-lg text-primary font-medium">
                    {offer.subtitle}
                  </p>
                </div>
                <p className="text-muted-foreground mb-8 text-lg">
                  {offer.description}
                </p>
                <ul className="space-y-4">
                  {offer.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Un Accompagnement Global
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
              De l'analyse initiale à la mise en œuvre opérationnelle, nous vous
              accompagnons à chaque étape de votre projet PCA/PRA
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-2xl border border-border">
                <div className="text-4xl font-bold text-primary mb-4">01</div>
                <h3 className="text-xl font-semibold mb-3">Analyse</h3>
                <p className="text-muted-foreground">
                  Évaluation des risques et identification des besoins spécifiques
                </p>
              </div>

              <div className="bg-card p-8 rounded-2xl border border-border">
                <div className="text-4xl font-bold text-primary mb-4">02</div>
                <h3 className="text-xl font-semibold mb-3">Conception</h3>
                <p className="text-muted-foreground">
                  Élaboration de stratégies adaptées et dimensionnement des
                  solutions
                </p>
              </div>

              <div className="bg-card p-8 rounded-2xl border border-border">
                <div className="text-4xl font-bold text-primary mb-4">03</div>
                <h3 className="text-xl font-semibold mb-3">Déploiement</h3>
                <p className="text-muted-foreground">
                  Mise en œuvre, tests et transfert de compétences
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-accent/10 p-12 rounded-3xl border border-primary/20 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Prêt à Sécuriser Votre Activité ?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contactez-nous pour discuter de vos besoins en continuité et reprise
              d'activité
            </p>
            <a
              href="#/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]"
            >
              Nous Contacter
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}