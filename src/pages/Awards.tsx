import { motion } from "framer-motion";
import { Award, Trophy, Medal, Star, Globe, Home, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import ashokaImg from "@/assets/awards/ashoka-fellowship.jpg";
import schwabImg from "@/assets/awards/schwab-foundation.jpg";
import dubaiImg from "@/assets/awards/dubai-award.jpg";
import japanImg from "@/assets/awards/japan-child-labor.jpg";
import habitatImg from "@/assets/awards/world-habitat.jpg";
import frenchImg from "@/assets/awards/french-medal.jpg";

const awards = [
  {
    year: "2004",
    title: "Ashoka Fellowship",
    description:
      "The founder of BLACD, Mr. Maher Boshra, was awarded the prestigious Ashoka Fellowship for his social entrepreneurial work.",
    icon: Star,
    image: ashokaImg,
  },
  {
    year: "2006",
    title: "Schwab Foundation for Social Entrepreneurship",
    description:
      "Mr. Boshra was nominated for the Schwab Foundation for Social Entrepreneurship award for BLACD's practical solutions to development issues in Upper Egypt. The Director of BLACD, Mr. Maher Boshra, received an award for Social Entrepreneurship at the World Economic Forum in Sharm El-Sheikh.",
    icon: Globe,
    image: schwabImg,
  },
  {
    year: "2008",
    title: "Dubai International Award for Best Practices",
    description:
      "Dubai International Award for Best Practices to Improve the Living Environment in the year 2008.",
    icon: Trophy,
    image: dubaiImg,
  },
  {
    year: "2009",
    title: "Best Practice Award — Preventing Child Labor",
    description:
      "Best Practice Award on Preventing Child Labor in Egypt by the Japan Social Development Fund on October 21, 2009.",
    icon: ShieldCheck,
    image: japanImg,
  },
  {
    year: "2010",
    title: "World Habitat Award",
    description:
      'World Habitat Award 2010 for the project of "Local Housing Movement Program", presented by the Building and Social Housing Foundation in London, according to the decision of UN-HABITAT in Nairobi and the United Nations University in Tokyo.',
    icon: Home,
    image: habitatImg,
  },
  {
    year: "2011",
    title: "Medal of the French Republic for Human Rights",
    description:
      "Better Life Association received the Medal of the French Republic for Human Rights for the Project of Improving the Livelihood of the Fisher Folk in Minia Governorate. The award was presented by the Ambassador of the French Republic in the Arab Republic of Egypt, Mr. John, at a reception and dinner in honor of the Association attended by some media people, diplomats and representatives of civil society organizations on Monday, 10/01/2011.",
    icon: Medal,
    image: frenchImg,
  },
];

const Awards = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-primary" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, hsl(var(--accent)) 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(var(--gold-glow)) 0%, transparent 50%)",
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
            <Award className="w-12 h-12 text-accent" />
          </motion.div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-5">
            Awards &amp; Recognition
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-primary-foreground/80 leading-relaxed">
            Over the years, BLACD and its founder Mr.&nbsp;Maher Boshra have
            been recognised internationally for pioneering rights-based
            development in Upper&nbsp;Egypt.
          </p>
        </motion.div>
      </div>
      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full" preserveAspectRatio="none">
          <path
            d="M0 80V30C240 60 480 0 720 30C960 60 1200 0 1440 30V80H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>

    {/* Awards List — alternating image + text */}
    <section className="py-20">
      <div className="container max-w-6xl space-y-24">
        {awards.map((award, i) => {
          const Icon = award.icon;
          const imageFirst = i % 2 === 0;

          return (
            <motion.div
              key={award.year + award.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${imageFirst ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-12 items-center`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2">
                <div className="relative group rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={award.image}
                    alt={award.title}
                    loading="lazy"
                    width={640}
                    height={512}
                    className="w-full h-64 md:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Year overlay */}
                  <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-accent text-accent-foreground font-display text-sm font-bold shadow-md">
                    {award.year}
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="w-full md:w-1/2 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="font-display text-sm font-semibold text-accent uppercase tracking-wider">
                    {award.year}
                  </span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground leading-tight">
                  {award.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {award.description}
                </p>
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
              { value: "6+", label: "International Awards" },
              { value: "2004", label: "First Recognition" },
              { value: "5+", label: "Countries Recognised" },
              { value: "20+", label: "Years of Impact" },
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

    <Footer />
  </div>
);

export default Awards;
