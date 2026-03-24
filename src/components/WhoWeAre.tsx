import { motion } from "framer-motion";
import { MapPin, Calendar, Users, UserCheck } from "lucide-react";

const highlights = [
  { icon: Calendar, label: "Established", value: "1995" },
  { icon: MapPin, label: "Location", value: "Minia, Egypt" },
  { icon: UserCheck, label: "Full-time Staff", value: "50" },
  { icon: Users, label: "Volunteers", value: "150+" },
];

const WhoWeAre = () => (
  <section id="who-we-are" className="py-24 bg-background">
    <div className="container space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center space-y-6"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Who We Are</span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          A Civic Organization for Human Rights & Development
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          BLACD is a civic, human, not-for-profit organization established in 1995 in Minia Governorate, Egypt. With a board of governance formed of five members from both men and women, BLACD is unique in targeting marginalized people such as quarry laborers, fishermen, small farmers, and women.
        </p>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Since 2000, BLACD has adopted the Human Rights Development Based Approach, integrating it into all policies and strategies — moving beyond simply filling needs and gaps to raising awareness and giving rights to marginalized and deprived people. We focus on organizing poor people in formal and informal institutions, building their capacity to claim their rights and lead their own advocacy campaigns.
        </p>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Today, BLACD has diversified experience in human rights development across the poorest communities of Upper Egypt and maintains effective relationships and networks with civil society and governmental organizations at multiple levels.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {highlights.map((h, i) => (
          <motion.div
            key={h.label}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="text-center p-6 bg-secondary rounded-xl space-y-2"
          >
            <h.icon className="w-6 h-6 text-accent mx-auto" />
            <p className="text-2xl font-bold text-foreground font-display">{h.value}</p>
            <p className="text-muted-foreground text-sm">{h.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhoWeAre;
