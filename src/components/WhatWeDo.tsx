import { motion } from "framer-motion";
import { Scale, BookOpen, Home, Briefcase, Stethoscope } from "lucide-react";

const services = [
  { icon: Scale, title: "Democracy & Human Rights", desc: "Promoting citizenship, human rights awareness, tolerance, and community participation. Building capacity of local popular councils and advocating for marginalized people's rights in policies and legislation." },
  { icon: BookOpen, title: "Education", desc: "Improving the educational level of children by sending dropped-out children back to school, providing first-time school access, and running literacy programs for women across targeted communities." },
  { icon: Home, title: "Housing", desc: "Helping 5,000 families access affordable, decent housing. Improving housing conditions through appropriate technologies and better use of natural resources in targeted communities." },
  { icon: Briefcase, title: "Economic Empowerment", desc: "Creating opportunities for marginalized youth, women, and workers to improve their economic status. Supporting fishermen, quarry laborers, small farmers, and women with skills and resources." },
  { icon: Stethoscope, title: "Health", desc: "Working to improve healthcare access for the poorest communities, protecting women and children from violence, and connecting families with essential health services in Upper Egypt." },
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
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Five Areas of Development</h2>
        <p className="text-muted-foreground text-lg">We work across five major areas to create lasting, rights-based change in Egypt's most marginalized communities.</p>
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
