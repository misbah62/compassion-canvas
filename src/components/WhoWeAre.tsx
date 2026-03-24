import { motion } from "framer-motion";

const WhoWeAre = () => (
  <section id="who-we-are" className="py-24 bg-background">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center space-y-6"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Who We Are</span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          A Community Rooted in Compassion
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          HopeWell Foundation is a welfare-based non-profit organization committed to supporting underserved communities and creating meaningful social impact. Founded on the belief that every person deserves dignity, opportunity, and hope, we work tirelessly to bridge gaps in education, healthcare, food security, and emergency relief. Our dedicated team of volunteers, donors, and partners come together to serve those who need it most — because real change starts with real care.
        </p>
      </motion.div>
    </div>
  </section>
);

export default WhoWeAre;
