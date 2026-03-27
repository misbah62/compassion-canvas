import { motion } from "framer-motion";
import { MapPin, Calendar, Users, UserCheck, Target, ShieldCheck } from "lucide-react";

const highlights = [
  { icon: Calendar, label: "Established", value: "1995" },
  { icon: MapPin, label: "Location", value: "Minia, Egypt" },
  { icon: UserCheck, label: "Full-time Staff", value: "50" },
  { icon: Users, label: "Volunteers", value: "150+" },
];

const WhoWeAre = () => (
  <section id="who-we-are" className="py-24 bg-background">
    <div className="container space-y-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto text-center space-y-4"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">
          Who We Are
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground font-display">
          A Civic Organization for Human Rights & Development
        </h2>
      </motion.div>

      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mt-1">
              <ShieldCheck className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2 text-lg">Our Identity</h3>
              <p className="text-muted-foreground leading-relaxed">
                BLACD is a civic, human, not-for-profit organization established in 1995 in Minia Governorate, Egypt. With a board of governance formed of five members from both men and women, BLACD is unique in targeting marginalized people such as quarry laborers, fishermen, small farmers, and women.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mt-1">
              <Target className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2 text-lg">Our Approach</h3>
              <p className="text-muted-foreground leading-relaxed">
                Since 2000, BLACD has adopted the Human Rights Development Based Approach, integrating it into all policies and strategies — moving beyond simply filling needs and gaps to raising awareness and giving rights to marginalized and deprived people.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="space-y-6"
        >
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mt-1">
              <Users className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2 text-lg">Community Focus</h3>
              <p className="text-muted-foreground leading-relaxed">
                We focus on organizing poor people in formal and informal institutions, building their capacity to claim their rights and lead their own advocacy campaigns for lasting change.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mt-1">
              <MapPin className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2 text-lg">Our Reach</h3>
              <p className="text-muted-foreground leading-relaxed">
                Today, BLACD has diversified experience in human rights development across the poorest communities of Upper Egypt and maintains effective relationships and networks with civil society and governmental organizations at multiple levels.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {highlights.map((h, i) => (
          <motion.div
            key={h.label}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="text-center p-6 bg-secondary rounded-xl space-y-2 border border-border/50"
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
