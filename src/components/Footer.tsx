import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="py-12 bg-foreground">
    <div className="container text-center space-y-4">
      <a href="#" className="inline-flex items-center gap-2 font-display text-xl font-bold text-background">
        <Heart className="w-5 h-5 fill-accent text-accent" />
        HopeWell
      </a>
      <p className="text-background/50 text-sm max-w-md mx-auto">
        A registered non-profit organization dedicated to serving communities and transforming lives through compassion and action.
      </p>
      <p className="text-background/30 text-xs">
        © {new Date().getFullYear()} HopeWell Foundation. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
