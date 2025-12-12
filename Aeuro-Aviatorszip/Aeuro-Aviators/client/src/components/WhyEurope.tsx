import { motion } from "framer-motion";
import { Globe, Award, BadgeEuro, ShieldCheck } from "lucide-react";
import europeMap from "@assets/generated_images/stylized_tech_map_of_europe_with_flight_paths.png";

const features = [
  {
    icon: Globe,
    title: "EASA License",
    description: "Gain a globally recognized EASA license allowing you to fly for major airlines worldwide."
  },
  {
    icon: BadgeEuro,
    title: "Cost Effective",
    description: "Quality training at competitive rates compared to US and Asian flight schools."
  },
  {
    icon: ShieldCheck,
    title: "High Standards",
    description: "Train under the strictest safety regulations and highest educational standards."
  },
  {
    icon: Award,
    title: "Top Airlines",
    description: "Direct pathways to major carriers like Lufthansa, Ryanair, and Air France."
  }
];

export default function WhyEurope() {
  return (
    <section id="why-europe" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none">
        <img src={europeMap} alt="Map" className="object-cover w-full h-full mix-blend-multiply dark:mix-blend-screen" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 text-primary">Why Train in Europe?</h2>
          <p className="text-muted-foreground text-lg">
            Europe offers a unique blend of rigorous training standards, diverse flying conditions, and rich cultural experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card p-8 rounded-2xl shadow-sm border border-border hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
