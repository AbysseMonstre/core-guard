import { motion } from "framer-motion";
import { Shield, Target, Users, Award, TrendingUp, CheckCircle } from "lucide-react";
import { IMAGES } from "@/assets/images";

export default function About() {
  const values = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Accompagnement",
      description: "Nous accompagnons nos clients dans toutes les phases de leurs projets PCA/PRA, de l'analyse initiale à la mise en œuvre opérationnelle."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Transfert de compétences",
      description: "Notre approche privilégie le transfert de savoir-faire pour garantir l'autonomie de nos clients dans la gestion de leur continuité d'activité."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Pragmatisme",
      description: "Nous proposons des solutions concrètes et adaptées aux réalités opérationnelles de chaque organisation, sans complexité inutile."
    }
  ];

  const expertise = [
    "Plus de 20 ans d'expérience en continuité d'activité",
    "Expertise reconnue en secteurs bancaire, industriel et télécoms",
    "Approche opérationnelle et participative",
    "Retours d'expérience précieux sur de nombreux projets",
    "Méthodologies éprouvées et conformes aux normes",
    "Équipe pluridisciplinaire d'experts techniques et fonctionnels"
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.TEAM_1} 
            alt="Équipe Core Guard" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">Qui sommes-nous</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
              Core Guard
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Votre partenaire de confiance pour la continuité d'activité et la reprise après sinistre
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Notre histoire</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                Core Guard est née de la conviction que la continuité d'activité ne doit pas être un luxe réservé aux grandes entreprises, mais une nécessité accessible à toutes les organisations soucieuses de leur pérennité.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Forte de plus de 20 ans d'expérience dans les domaines de la continuité d'activité et de la reprise après sinistre, notre équipe a accompagné de nombreuses organisations dans la sécurisation de leurs activités critiques.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Nous avons développé une expertise reconnue auprès des établissements bancaires, des industries, des opérateurs de télécommunication et des organismes du service public, en proposant des solutions PCA & PRA adaptées à leurs enjeux spécifiques.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Notre approche</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Une démarche opérationnelle, participative et pragmatique au service de votre résilience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-card border border-border rounded-2xl p-8 h-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/30">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
                <Award className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium text-accent">Expertise reconnue</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Plus de 20 ans d'expérience</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Une expertise éprouvée au service de votre continuité d'activité
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {expertise.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start gap-4 bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Notre engagement</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Chez Core Guard, nous nous engageons à fournir des solutions de continuité d'activité qui allient excellence technique, conformité réglementaire et pragmatisme opérationnel. Notre objectif est de vous permettre de faire face sereinement à tous les scénarios de crise.
            </p>
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20">
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-medium text-primary">Votre résilience, notre priorité</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}