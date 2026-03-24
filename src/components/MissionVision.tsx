import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";

const cards = [
  {
    icon: Eye,
    label: "Our Vision",
    text: "Egyptian communities — with the focus on Upper Egypt — enjoy their rights and positively participate in addressing their own life issues, for their better life. BLACD is pioneer and effective because it owns the needed systems, relations, human resources, finance and information that ensure its ability to achieve its vision.",
  },
  {
    icon: Target,
    label: "Our Mission",
    text: "We work to empower the most marginalized and poorest people to enjoy their rights through promoting the culture of Rights Based Approach in development, community organization, empowering executive and civic institutions to play their community roles effectively, linking them with policy makers, helping them lead advocacy issues, and building local, regional and international networks.",
  },
];

const MissionVision = () => (
  <section id="mission" className="py-24 bg-secondary">
    <div className="container">
      <div className="grid md:grid-cols-2 gap-8">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="bg-background rounded-xl p-10 space-y-4 shadow-sm"
          >
            <div className="w-14 h-14 rounded-lg bg-accent/15 flex items-center justify-center">
              <c.icon className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">{c.label}</h3>
            <p className="text-muted-foreground leading-relaxed">{c.text}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-8 bg-background rounded-xl p-10 shadow-sm space-y-4"
      >
        <h3 className="text-2xl font-bold text-foreground">What Makes BLACD Unique</h3>
        <p className="text-muted-foreground leading-relaxed">
          BLACD's uniqueness lies in its many years of experience in community and rights-based development as well as human relief services. We have strong relationships and networks with local, regional and international individuals and organizations, along with clear written internal financial and administrative systems that ensure transparency and accountability.
        </p>
      </motion.div>
    </div>
  </section>
);

export default MissionVision;
