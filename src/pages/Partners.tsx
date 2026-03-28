import { motion } from "framer-motion";
import { ExternalLink, Handshake, Globe, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import oxfamImg from "@/assets/partners/oxfam-novib.jpg";
import fordImg from "@/assets/partners/ford-foundation.jpg";
import diakoniaImg from "@/assets/partners/diakonia.jpg";
import christianImg from "@/assets/partners/christian-aid.jpg";
import unicefImg from "@/assets/partners/unicef.jpg";
import efgImg from "@/assets/partners/efg-hermes.jpg";
import undpImg from "@/assets/partners/undp.jpg";
import euImg from "@/assets/partners/european-commission.jpg";
import hicImg from "@/assets/partners/hic-hlrn.jpg";

const partners = [
  {
    name: "Oxfam Novib",
    since: "2004",
    country: "Netherlands",
    focus: "Women Empowerment & Democracy",
    description:
      "Since 2004, BLACD has received support from Dutch Oxfam Novib to empower women and improve democracy at the village level.",
    url: "http://www.oxfamnovib.nl",
    image: oxfamImg,
  },
  {
    name: "Ford Foundation",
    since: "2006",
    country: "United States",
    focus: "Civil Society & Livelihoods",
    description:
      "Since 2006, the American Ford Foundation has been supporting BLACD to build the capacity of civil society organizations in Minya. Prior to this the Ford Foundation supported BLACD efforts to improve the livelihood of Fisher Folk.",
    url: "http://www.fordfound.org",
    image: fordImg,
  },
  {
    name: "Diakonia",
    since: "2004",
    country: "Sweden",
    focus: "Ending FGM",
    description:
      "Since 2004, BLACD has received support from Swedish Diakonia to prevent young girls from being subjected to the harmful tradition of Female Genital Mutilation.",
    url: "http://www.diakonia.se",
    image: diakoniaImg,
  },
  {
    name: "Christian Aid",
    since: "2004",
    country: "United Kingdom",
    focus: "Fishing Communities & HIV/AIDS",
    description:
      "Since 2004, British Christian Aid has supported BLACD in its efforts to improve the livelihood of poor fishing communities along the Nile. Christian Aid is also supporting BLACD efforts to raise awareness of HIV/AIDS in 20 communities in Minya.",
    url: "http://www.christianaid.org.uk",
    image: christianImg,
  },
  {
    name: "UNICEF",
    since: "2004",
    country: "International",
    focus: "Eliminating FGM",
    description:
      "Since 2004, BLACD has been working with UNICEF to eliminate the tradition of Female Genital Mutilation in villages in Minya.",
    url: "http://www.unicef.org",
    image: unicefImg,
  },
  {
    name: "EFG-Hermes Foundation",
    since: "2008",
    country: "Egypt",
    focus: "Housing & Clean Water",
    description:
      "Since 2008, EFG-Hermes Foundation has supported BLACD in its efforts to improve housing and install sanitary latrines and provide piped clean water to houses lacking this basic service.",
    url: "http://www.efg-hermes.com",
    image: efgImg,
  },
  {
    name: "UNDP",
    since: "2004",
    country: "International",
    focus: "Children's Human Rights Education",
    description:
      "Since 2004, BLACD has been using art to teach children about Human Rights as part of the nation-wide Think Twice project funded by UNDP.",
    url: "http://www.undp.org",
    image: undpImg,
  },
  {
    name: "European Commission — Delegation to Egypt",
    since: "2007",
    country: "European Union",
    focus: "Village-Level Democracy",
    description:
      "Since 2007, BLACD has received support from the Delegation of the European Commission to Egypt to increase democracy at the village level to the capital.",
    url: "http://www.delegy.ec.europa.eu",
    image: euImg,
  },
  {
    name: "HIC & HLRN",
    since: "2003",
    country: "International",
    focus: "Housing & Land Rights Network",
    description:
      "BLACD is a HIC and HLRN member since 2003, connecting with the global Habitat International Coalition and Housing and Land Rights Network.",
    url: "http://www.hic-net.org",
    image: hicImg,
  },
];

const Partners = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-primary" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 40%, hsl(var(--accent)) 0%, transparent 50%), radial-gradient(circle at 70% 60%, hsl(var(--gold-glow)) 0%, transparent 50%)",
        }}
      />
      <div className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-accent/20 border-2 border-accent/30 mb-8"
          >
            <Handshake className="w-12 h-12 text-accent" />
          </motion.div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-5">
            Our Partners
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-primary-foreground/80 leading-relaxed">
            BLACD's impact is made possible through the generous support and
            collaboration of international organisations that share our
            commitment to human rights and community development.
          </p>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 80V30C240 60 480 0 720 30C960 60 1200 0 1440 30V80H0Z" fill="hsl(var(--background))" />
        </svg>
      </div>
    </section>

    {/* Partners — alternating image + text */}
    <section className="py-20">
      <div className="container max-w-6xl space-y-28">
        {partners.map((partner, i) => {
          const imageFirst = i % 2 === 0;

          return (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${imageFirst ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-14 items-center`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2">
                <div className="relative group">
                  <div className="absolute -inset-3 bg-accent/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src={partner.image}
                      alt={partner.name}
                      loading="lazy"
                      width={640}
                      height={512}
                      className="w-full h-64 md:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    {/* Since badge */}
                    <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-accent text-accent-foreground font-display text-sm font-bold shadow-md">
                      Since {partner.since}
                    </div>
                    {/* Country badge */}
                    <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white/90 text-sm font-medium">
                      <Globe className="w-4 h-4" />
                      {partner.country}
                    </div>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="w-full md:w-1/2 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                  {partner.focus}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground leading-tight">
                  {partner.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {partner.description}
                </p>
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors group/link"
                >
                  Visit Website
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>

    {/* Stats bar */}
    <section className="pb-20">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-primary p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "9+", label: "International Partners" },
              { value: "2003", label: "First Partnership" },
              { value: "7+", label: "Countries" },
              { value: "20+", label: "Years of Collaboration" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl md:text-4xl font-bold text-accent mb-1">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/70 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>

    {/* CTA */}
    <section className="pb-20">
      <div className="container max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Become a Partner
          </h2>
          <p className="max-w-xl mx-auto text-muted-foreground leading-relaxed">
            Join our network of international organisations committed to
            empowering marginalised communities in Upper Egypt.
          </p>
          <a
            href="#cta"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-accent-foreground font-semibold text-lg hover:bg-accent/90 transition-colors shadow-lg hover:shadow-xl"
          >
            <ExternalLink className="w-5 h-5" />
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Partners;
