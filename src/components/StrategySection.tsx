import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const strategies = [
  "Build community awareness in citizenship, accepting others, tolerance, and human rights",
  "Empower poor farmers, fishermen, quarry workers and other marginalized people with information to claim their rights and build representative networks",
  "Involve popular local council members and representatives in shaping Egypt's future through legislation and constitutional dialogue",
  "Achieve women and children's rights — access to education, health services, and active community participation",
  "Build institutional capacity of 100 local community organizations for effective civil society advocacy",
  "Provide emergency humanitarian aid for housing, health, education, and other urgent needs",
  "Enhance BLACD's internal capacity in human resources, financial management, IT, and partnerships",
];

const StrategySection = () => (
  <section id="strategy" className="py-24 bg-background">
    <div className="container">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6 md:sticky md:top-24"
        >
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Strategy</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">How We Create Lasting Change</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            BLACD's strategy is built on the Human Rights Development Based Approach — going beyond service delivery to empower communities to advocate for and secure their own rights, build strong institutions, and create sustainable development from the ground up.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-4"
        >
          {strategies.map((s, i) => (
            <div key={i} className="flex items-start gap-3 p-4 bg-secondary rounded-lg">
              <ArrowRight className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <span className="text-foreground text-sm font-medium">{s}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default StrategySection;
