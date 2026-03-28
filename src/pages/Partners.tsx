import { motion } from "framer-motion";
import { ExternalLink, Handshake } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const partners = [
  {
    name: "Oxfam Novib",
    since: "2004",
    country: "Netherlands",
    description:
      "Since 2004, BLACD has received support from Dutch Oxfam Novib to empower women and improve democracy at the village level.",
    url: "http://www.oxfamnovib.nl",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    name: "Ford Foundation",
    since: "2006",
    country: "United States",
    description:
      "Since 2006, the American Ford Foundation has been supporting BLACD to build the capacity of civil society organizations in Minya. Prior to this the Ford Foundation supported BLACD efforts to improve the livelihood of Fisher Folk.",
    url: "http://www.fordfound.org",
    color: "from-blue-500/20 to-indigo-500/20",
  },
  {
    name: "Diakonia",
    since: "2004",
    country: "Sweden",
    description:
      "Since 2004, BLACD has received support from Swedish Diakonia to prevent young girls from being subjected to the harmful tradition of Female Genital Mutilation.",
    url: "http://www.diakonia.se",
    color: "from-yellow-500/20 to-amber-500/20",
  },
  {
    name: "Christian Aid",
    since: "2004",
    country: "United Kingdom",
    description:
      "Since 2004, British Christian Aid has supported BLACD in its efforts to improve the livelihood of poor fishing communities along the Nile. Christian Aid is also supporting BLACD efforts to raise awareness of HIV/AIDS in 20 communities in Minya.",
    url: "http://www.christianaid.org.uk",
    color: "from-red-500/20 to-rose-500/20",
  },
  {
    name: "UNICEF",
    since: "2004",
    country: "International",
    description:
      "Since 2004, BLACD has been working with UNICEF to eliminate the tradition of Female Genital Mutilation in villages in Minya.",
    url: "http://www.unicef.org",
    color: "from-cyan-500/20 to-sky-500/20",
  },
  {
    name: "EFG-Hermes Foundation",
    since: "2008",
    country: "Egypt",
    description:
      "Since 2008, EFG-Hermes Foundation has supported BLACD in its efforts to improve housing and install sanitary latrines and provide piped clean water to houses lacking this basic service.",
    url: "http://www.efg-hermes.com",
    color: "from-purple-500/20 to-violet-500/20",
  },
  {
    name: "UNDP",
    since: "2004",
    country: "International",
    description:
      "Since 2004, BLACD has been using art to teach children about Human Rights as part of the nation-wide Think Twice project funded by UNDP.",
    url: "http://www.undp.org",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    name: "European Commission — Delegation to Egypt",
    since: "2007",
    country: "European Union",
    description:
      "Since 2007, BLACD has received support from the Delegation of the European Commission to Egypt to increase democracy at the village level to the capital.",
    url: "http://www.delegy.ec.europa.eu",
    color: "from-indigo-500/20 to-blue-500/20",
  },
  {
    name: "HIC & HLRN",
    since: "2003",
    country: "International",
    description:
      "BLACD is a HIC and HLRN member since 2003, connecting with the global Habitat International Coalition and Housing and Land Rights Network.",
    url: "http://www.hic-net.org",
    color: "from-teal-500/20 to-green-500/20",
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
            BLACD's impact is made possible through the generous support and collaboration
            of international organisations that share our commitment to human rights and
            community development.
          </p>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full" preserveAspectRatio="none">
          <path
            d="M0 80V30C240 60 480 0 720 30C960 60 1200 0 1440 30V80H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>

    {/* Partners Grid — staggered masonry-style */}
    <section className="py-20">
      <div className="container max-w-6xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner, i) => (
            <motion.a
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`group relative flex flex-col rounded-2xl border border-border bg-card p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                i === 0 || i === 5 ? "lg:col-span-2" : ""
              }`}
            >
              {/* Gradient bg */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${partner.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              <div className="relative z-10 flex flex-col h-full">
                {/* Top row: logo placeholder + meta */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-secondary flex items-center justify-center font-display text-lg font-bold text-primary">
                    {partner.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                      {partner.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">
                        Since {partner.since}
                      </span>
                      <span>{partner.country}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {partner.description}
                </p>

                {/* Link */}
                <div className="flex items-center gap-1.5 mt-4 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Visit website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>

    {/* Partnership CTA */}
    <section className="pb-20">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-primary p-8 md:p-12 text-center"
        >
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Become a Partner
          </h2>
          <p className="max-w-xl mx-auto text-primary-foreground/70 mb-6">
            Join our network of international organisations committed to
            empowering marginalised communities in Upper Egypt.
          </p>
          <a
            href="#cta"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Partners;
