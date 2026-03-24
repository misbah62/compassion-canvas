import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";

const cards = [
  {
    icon: Target,
    label: "Our Mission",
    text: "To empower communities through sustainable support, education, and care — ensuring every individual has the resources and opportunities to thrive. We are committed to breaking cycles of poverty, building resilience, and fostering a culture of compassion and service.",
  },
  {
    icon: Eye,
    label: "Our Vision",
    text: "A world where no one is left behind. We envision a future where every family is safe, every child is educated, every community is healthy, and every person is treated with dignity. Together, we are building that future — one act of kindness at a time.",
  },
];

const MissionVision = () => (
  <section id="mission" className="py-24 bg-secondary">
    <div className="container">
      <div className="grid md:grid-cols-2 gap-8">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="bg-background rounded-xl p-10 space-y-4 shadow-sm"
          >
            <div className="w-14 h-14 rounded-lg bg-accent/15 flex items-center justify-center">
              <c.icon className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">{c.label}</h3>
            <p className="text-muted-foreground leading-relaxed">{c.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MissionVision;
