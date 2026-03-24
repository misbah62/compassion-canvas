import { motion } from "framer-motion";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import team4 from "@/assets/team-4.jpg";

const team = [
  { name: "Sarah Mitchell", role: "Founder & Executive Director", img: team1 },
  { name: "David Chen", role: "Director of Operations", img: team2 },
  { name: "Maria Santos", role: "Community Outreach Lead", img: team3 },
  { name: "James Rivera", role: "Volunteer Coordinator", img: team4 },
];

const TeamSection = () => (
  <section id="team" className="py-24 bg-background">
    <div className="container space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center space-y-4 max-w-2xl mx-auto"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Team</span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Meet the People Behind HopeWell</h2>
        <p className="text-muted-foreground text-lg">Passionate leaders dedicated to making a lasting difference.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {team.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="text-center space-y-4 group"
          >
            <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-accent/20 group-hover:border-accent/50 transition-colors">
              <img src={t.img} alt={t.name} loading="lazy" width={512} height={512} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-lg">{t.name}</h3>
              <p className="text-muted-foreground text-sm">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;
