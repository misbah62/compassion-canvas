import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, Users, Mail } from "lucide-react";

const CTASection = () => (
  <section id="cta" className="py-24 bg-primary">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center space-y-8"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground">
          Stand With the Marginalized. Build a Better Egypt.
        </h2>
        <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
          Whether you donate, volunteer, or partner with us — your support directly empowers quarry laborers, fishermen, small farmers, women, and children across Upper Egypt to claim their rights and transform their communities.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base px-8 gap-2">
            <Heart className="w-5 h-5" />
            Donate Now
          </Button>
          <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base px-8 gap-2">
            <Users className="w-5 h-5" />
            Volunteer
          </Button>
          <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base px-8 gap-2">
            <Mail className="w-5 h-5" />
            Contact Us
          </Button>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
