import { motion } from "framer-motion";
import { MapPin, Calendar, Users, UserCheck } from "lucide-react";

const stats = [
  { icon: Calendar, label: "Established", value: "1995" },
  { icon: MapPin, label: "Location", value: "Minia, Egypt" },
  { icon: UserCheck, label: "Full-time Staff", value: "50" },
  { icon: Users, label: "Volunteers", value: "150+" },
];

const WhoWeAre = () => (
  <section id="who-we-are" className="py-24 bg-background overflow-hidden">
    <div className="container">
      {/* Top: Giant accent number + intro */}
      <div className="relative mb-20">
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.06, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="absolute -top-16 -left-4 text-[12rem] md:text-[18rem] font-display font-bold text-primary leading-none select-none pointer-events-none"
        >
          95
        </motion.span>

        <div className="relative z-10 grid md:grid-cols-[1fr,2px,1fr] gap-8 md:gap-12 items-start pt-8">
          {/* Left: Heading */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-accent/15 text-accent text-xs font-semibold tracking-widest uppercase">
              Since 1995
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground font-display leading-tight">
              Who <br className="hidden md:block" />
              We Are
            </h2>
            <div className="w-16 h-1 bg-accent rounded-full" />
          </motion.div>

          {/* Divider */}
          <div className="hidden md:block bg-border h-full" />

          {/* Right: Lead paragraph */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-4 md:pt-2"
          >
            <p className="text-lg text-foreground font-medium leading-relaxed">
              BLACD is a civic, human, not-for-profit organization established in 1995 in Minia Governorate, Egypt.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With a board of governance formed of five members from both men and women, BLACD is unique in targeting marginalized people such as quarry laborers, fishermen, small farmers, and women.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Middle: Two stacked text blocks with left accent border */}
      <div className="grid md:grid-cols-2 gap-8 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-l-4 border-accent pl-6 py-2"
        >
          <h3 className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">
            Rights-Based Approach
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            Since 2000, BLACD has adopted the Human Rights Development Based Approach, integrating it into all policies and strategies — moving beyond simply filling needs and gaps to raising awareness and giving rights to marginalized and deprived people. We focus on organizing poor people in formal and informal institutions, building their capacity to claim their rights and lead their own advocacy campaigns.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="border-l-4 border-primary pl-6 py-2"
        >
          <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Our Reach Today
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            Today, BLACD has diversified experience in human rights development across the poorest communities of Upper Egypt and maintains effective relationships and networks with civil society and governmental organizations at multiple levels.
          </p>
        </motion.div>
      </div>

      {/* Bottom: Inline stats strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap justify-center gap-0 rounded-2xl overflow-hidden border border-border"
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex items-center gap-3 px-8 py-6 flex-1 min-w-[200px] ${
              i < stats.length - 1 ? "border-r border-border" : ""
            } bg-secondary/50 hover:bg-secondary transition-colors`}
          >
            <s.icon className="w-5 h-5 text-accent flex-shrink-0" />
            <div>
              <p className="text-xl font-bold text-foreground font-display">{s.value}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default WhoWeAre;
