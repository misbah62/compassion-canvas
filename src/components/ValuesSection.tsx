import { motion } from "framer-motion";
import { Heart, Shield, Gem, HandHeart, Sun, Users } from "lucide-react";

const values = [
  { icon: Heart, title: "Compassion", desc: "Leading with empathy in everything we do." },
  { icon: Shield, title: "Transparency", desc: "Open and honest about our work and finances." },
  { icon: Gem, title: "Dignity", desc: "Treating every person with respect and worth." },
  { icon: HandHeart, title: "Service", desc: "Putting others before ourselves, always." },
  { icon: Sun, title: "Hope", desc: "Believing in a brighter future for everyone." },
  { icon: Users, title: "Community", desc: "Stronger together, united in purpose." },
];

const ValuesSection = () => (
  <section className="py-24 bg-secondary">
    <div className="container space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center space-y-4 max-w-2xl mx-auto"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Values</span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">What Guides Us Every Day</h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="flex gap-4 items-start p-6 bg-background rounded-xl"
          >
            <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center shrink-0">
              <v.icon className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-lg">{v.title}</h3>
              <p className="text-muted-foreground text-sm">{v.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ValuesSection;
