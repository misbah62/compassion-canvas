import { motion } from "framer-motion";
import { MapPin, Calendar, Users, UserCheck, Heart, ArrowRight } from "lucide-react";

const WhoWeAre = () => (
  <section id="who-we-are" className="py-0 overflow-hidden">
    {/* Full-width split layout */}
    <div className="grid lg:grid-cols-2 min-h-[700px]">
      {/* Left: Dark panel with content */}
      <div className="bg-primary text-primary-foreground p-10 md:p-16 lg:p-20 flex flex-col justify-center relative overflow-hidden">
        {/* Decorative circle */}
        <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full border border-primary-foreground/10" />
        <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full border border-primary-foreground/10" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10"
        >
          <div className="flex items-center gap-3 mb-8">
            <Heart className="w-5 h-5 text-accent" fill="currentColor" />
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-accent">
              Established 1995
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.1] mb-8">
            Who
            <br />
            We Are
          </h2>

          <div className="w-20 h-[2px] bg-accent mb-8" />

          <p className="text-lg md:text-xl leading-relaxed text-primary-foreground/90 mb-6">
            BLACD is a civic, human, not-for-profit organization established in 1995 in Minia Governorate, Egypt.
          </p>

          <p className="text-base leading-relaxed text-primary-foreground/70 mb-10">
            With a board of governance formed of five members from both men and women, BLACD is unique in targeting marginalized people such as quarry laborers, fishermen, small farmers, and women.
          </p>

          {/* Inline stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: Calendar, value: "1995", label: "Established" },
              { icon: MapPin, value: "Egypt", label: "Geographic Scope" },
              { icon: UserCheck, value: "50", label: "Full-time Staff" },
              { icon: Users, value: "150+", label: "Volunteers" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                  <stat.icon className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold">{stat.value}</p>
                  <p className="text-xs text-primary-foreground/50 uppercase tracking-wider">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right: Light panel with approach content */}
      <div className="bg-secondary/30 p-10 md:p-16 lg:p-20 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-10"
        >
          {/* Block 1 */}
          <div className="relative">
            <span className="absolute -left-6 top-0 text-7xl font-display font-bold text-accent/10 leading-none select-none">
              01
            </span>
            <div className="pl-8 border-l-2 border-accent">
              <h3 className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">
                Rights-Based Approach
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Since 2000, BLACD has adopted the Human Rights Development Based Approach, integrating it into all policies and strategies — moving beyond simply filling needs and gaps to raising awareness and giving rights to marginalized and deprived people.
              </p>
            </div>
          </div>

          {/* Block 2 */}
          <div className="relative">
            <span className="absolute -left-6 top-0 text-7xl font-display font-bold text-primary/10 leading-none select-none">
              02
            </span>
            <div className="pl-8 border-l-2 border-primary">
              <h3 className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
                Community Organizing
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We focus on organizing poor people in formal and informal institutions, building their capacity to claim their rights and lead their own advocacy campaigns.
              </p>
            </div>
          </div>

          {/* Block 3 */}
          <div className="relative">
            <span className="absolute -left-6 top-0 text-7xl font-display font-bold text-foreground/5 leading-none select-none">
              03
            </span>
            <div className="pl-8 border-l-2 border-foreground/20">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-widest mb-3">
                Our Reach Today
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Today, BLACD has diversified experience in human rights development across the poorest communities of Upper Egypt and maintains effective relationships and networks with civil society and governmental organizations at multiple levels.
              </p>
            </div>
          </div>

          {/* CTA link */}
          <motion.a
            href="#mission-vision"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-wider hover:gap-3 transition-all"
          >
            Explore Our Mission <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default WhoWeAre;
