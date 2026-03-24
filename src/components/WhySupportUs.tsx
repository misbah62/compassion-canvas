import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const reasons = [
  "100% of donations go directly to programs and services",
  "Transparent financial reporting published annually",
  "Grassroots approach ensuring aid reaches those in need",
  "Partnerships with trusted local and international organizations",
  "Volunteer-driven model that maximizes every dollar",
  "Measurable outcomes with regular impact reports",
];

const WhySupportUs = () => (
  <section className="py-24 bg-secondary">
    <div className="container">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">Why Support Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Your Support Creates Real Change</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            When you donate, volunteer, or partner with HopeWell Foundation, you're not just giving — you're investing in a better future. Here's why thousands trust us with their support.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-4"
        >
          {reasons.map((r, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <span className="text-foreground font-medium">{r}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default WhySupportUs;
