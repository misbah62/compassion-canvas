import { motion } from "framer-motion";
import { Heart, Shield, Scale, HandHeart, Users, Globe, Handshake, Award } from "lucide-react";

const values = [
  { icon: Scale, title: "Rights, Not Charity", desc: "Community members have rights to enjoy — not just receive services. They participate in program design, implementation, and evaluation." },
  { icon: Users, title: "Citizen Participation", desc: "Encouraging citizen participation to enhance social coherence and community development." },
  { icon: HandHeart, title: "Empowerment", desc: "Enhancing social, political and economic empowerment to protect basic democratic rights." },
  { icon: Globe, title: "Respect Diversity", desc: "Respecting diversity and investing it in developing creative community interventions and programs." },
  { icon: Shield, title: "Transparency & Accountability", desc: "We are responsible, transparent, and accepting accountability in all of our business." },
  { icon: Handshake, title: "Integrity", desc: "Working with integrity and honesty without conflict of interest in all business and networking." },
  { icon: Heart, title: "Equality", desc: "No discrimination — respecting community culture and being responsible toward community benefits." },
  { icon: Award, title: "Quality & Partnership", desc: "Respecting positive competition that ensures the best quality. Building partnerships and respecting laws." },
];

const ValuesSection = () => (
  <section id="values" className="py-24 bg-secondary">
    <div className="container space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center space-y-4 max-w-2xl mx-auto"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Principles & Values</span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">What We Believe & Are Committed To</h2>
      </motion.div>

      {/* Two-column alternating layout */}
      <div className="space-y-6 max-w-4xl mx-auto">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className={`flex items-start gap-5 p-5 rounded-2xl border border-border/50 bg-background/60 backdrop-blur-sm ${
              i % 2 === 0 ? "mr-0 md:mr-16" : "ml-0 md:ml-16"
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-accent/10 border-2 border-accent/30 flex items-center justify-center shrink-0">
              <v.icon className="w-5 h-5 text-accent" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-foreground">{v.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ValuesSection;
