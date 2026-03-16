import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Shield, Server, Network, Database, Lock } from "lucide-react";
import { Service, Regulation } from "@/lib/index";
import { motion } from "framer-motion";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    shield: Shield,
    server: Server,
    network: Network,
    database: Database,
    lock: Lock,
  };

  const IconComponent = iconMap[service.icon] || Shield;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="h-full hover:shadow-lg transition-all duration-300 border-border/50">
        <CardHeader>
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <IconComponent className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
              <Badge variant="secondary" className="mb-3">
                {service.category === 'pca' ? 'PCA' : service.category === 'pra' ? 'PRA' : 'Conseil'}
              </Badge>
            </div>
          </div>
          <CardDescription className="text-base mt-2">{service.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.02 }}
      className="transition-transform"
    >
      <Card className="h-full text-center hover:shadow-lg transition-all duration-300 border-border/50">
        <CardHeader>
          <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10 w-fit">
            {icon}
          </div>
          <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface DomainCardProps {
  icon: React.ReactNode;
  title: string;
  items: string[];
}

export function DomainCard({ icon, title, items }: DomainCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="h-full hover:shadow-lg transition-all duration-300 border-border/50">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-accent/10">
              {icon}
            </div>
            <CardTitle className="text-xl">{title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {items.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <span className="text-sm text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface RegulationCardProps {
  regulation: Regulation;
}

export function RegulationCard({ regulation }: RegulationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="h-full hover:shadow-lg transition-all duration-300 border-border/50">
        <CardHeader>
          <div className="flex items-start justify-between gap-4 mb-2">
            <div className="flex-1">
              <CardTitle className="text-xl mb-2">{regulation.name}</CardTitle>
              <Badge variant="outline" className="font-mono text-xs">
                {regulation.code}
              </Badge>
            </div>
            <Shield className="w-6 h-6 text-primary shrink-0" />
          </div>
          <CardDescription className="text-base mt-3">{regulation.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold text-sm mb-2 text-foreground">Exigences :</h4>
            <ul className="space-y-1.5">
              {regulation.requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{req}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-2 text-foreground">Applicable à :</h4>
            <div className="flex flex-wrap gap-2">
              {regulation.applicableTo.map((sector, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {sector}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}