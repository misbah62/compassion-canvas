import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="py-12 bg-foreground">
    <div className="container text-center space-y-4">
      <a href="#" className="inline-flex items-center gap-2 font-display text-xl font-bold text-background">
        <Heart className="w-5 h-5 fill-accent text-accent" />
        BLACD
      </a>
      <p className="text-background/50 text-sm max-w-md mx-auto">
        A civic, human, not-for-profit organization established in 1995 in Minia Governorate, Egypt — empowering marginalized communities through human rights-based development.
      </p>
      <p className="text-background/30 text-xs">
        © {new Date().getFullYear()} BLACD. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
