import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-community.jpg";

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroImg} alt="BLACD community empowerment work in Upper Egypt" width={1920} height={1080} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/60 to-primary/30" />
    </div>

    <div className="container relative z-10 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl space-y-6"
      >
        <span className="inline-block text-accent font-semibold text-sm tracking-widest uppercase">
          Empowering Marginalized Communities Since 1995
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground leading-tight text-balance">
          Rights, Dignity & Development for All
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/85 max-w-lg">
          BLACD is a civic, human, not-for-profit organization based in Minia Governorate, Egypt — working to empower the poorest and most marginalized people to enjoy their rights and positively participate in shaping their own lives.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Button size="lg" variant="default" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base px-8" asChild>
            <a href="#cta">Get Involved</a>
          </Button>
          <Button size="lg" variant="outline" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base px-8" asChild>
            <a href="#who-we-are">Learn More</a>
          </Button>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
