import { motion } from "motion/react";
import { Library, Zap, Globe, Award } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Award,
      title: "Mastering Excellence",
      desc: "Our engineers ensure every groove translates your vision perfectly to the physical medium."
    },
    {
      icon: Zap,
      title: "Rapid Execution",
      desc: "Streamlined production lines that deliver premium vinyl without the industry standard delays."
    },
    {
      icon: Library,
      title: "Bespoke Packaging",
      desc: "From standard sleeves to complex limited-edition box sets with custom finishes."
    },
    {
      icon: Globe,
      title: "Global Logistics",
      desc: "Internal shipping networks providing door-to-door delivery to any studio or warehouse."
    }
  ];

  return (
    <section className="py-32 px-6 bg-brand-ink">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, i) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="space-y-6"
            >
              <feature.icon className="w-6 h-6 text-brand-gold" strokeWidth={1.5} />
              <h3 className="text-2xl font-serif">{feature.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed font-light">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
