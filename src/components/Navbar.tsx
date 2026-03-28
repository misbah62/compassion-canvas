import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "About", href: "#who-we-are" },
  { label: "Mission & Vision", href: "#mission" },
  { label: "What We Do", href: "#what-we-do" },
  { label: "Impact", href: "#impact" },
  { label: "Values", href: "#values" },
  { label: "Strategy", href: "#strategy" },
  { label: "Awards", href: "/awards" },
  { label: "Partners", href: "/partners" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2 font-display text-xl font-bold text-primary">
          <Heart className="w-6 h-6 fill-accent text-accent" />
          BLACD
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) =>
            l.href.startsWith("/") ? (
              <Link key={l.href} to={l.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                {l.label}
              </Link>
            ) : (
              <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                {l.label}
              </a>
            )
          )}
          <Button asChild size="sm">
            <a href="#cta">Get Involved</a>
          </Button>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-b border-border px-6 pb-4 space-y-3">
          {navLinks.map((l) =>
            l.href.startsWith("/") ? (
              <Link key={l.href} to={l.href} onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground hover:text-primary">
                {l.label}
              </Link>
            ) : (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-sm font-medium text-muted-foreground hover:text-primary">
                {l.label}
              </a>
            )
          )}
          <Button asChild size="sm" className="w-full">
            <a href="#cta" onClick={() => setOpen(false)}>Get Involved</a>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
