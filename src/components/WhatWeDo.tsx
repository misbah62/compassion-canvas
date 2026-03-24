import { motion } from "framer-motion";
import { Heart, BookOpen, Apple, Stethoscope, Users, ShieldCheck } from "lucide-react";

const services = [
  { icon: Heart, title: "Community Support", desc: "Providing holistic support to families and individuals facing hardship through counseling, resources, and advocacy." },
  { icon: BookOpen, title: "Education Programs", desc: "Offering scholarships, tutoring, and school supplies to children who deserve a bright academic future." },
  { icon: Apple, title: "Food Security", desc: "Running food banks, meal programs, and nutrition workshops to fight hunger in underserved areas." },
  { icon: Stethoscope, title: "Healthcare Access", desc: "Connecting families with affordable healthcare, wellness check-ups, and mental health services." },
  { icon: Users, title: "Women Empowerment", desc: "Equipping women with skills training, microloans, and mentorship to build independent livelihoods." },
  { icon: ShieldCheck, title: "Emergency Relief", desc: "Responding swiftly to disasters and crises with shelter, supplies, and long-term recovery assistance." },
];

const WhatWeDo = () => (
  <section id="what-we-do" className="py-24 bg-background">
    <div className="container space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center space-y-4 max-w-2xl mx-auto"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">What We Do</span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Core Programs</h2>
        <p className="text-muted-foreground text-lg">We run impactful programs across education, health, and community welfare to create lasting change.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="group bg-card border border-border rounded-xl p-8 hover:shadow-lg hover:border-accent/30 transition-all duration-300 space-y-4"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-accent/15 transition-colors">
              <s.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-foreground">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhatWeDo;
