import { motion } from "framer-motion";
import { Award, Trophy, Medal, Star, Globe, Home, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const awards = [
  {
    year: "2004",
    title: "Ashoka Fellowship",
    description:
      "The founder of BLACD, Mr. Maher Boshra, was awarded the prestigious Ashoka Fellowship for his social entrepreneurial work.",
    icon: Star,
    accent: true,
  },
  {
    year: "2006",
    title: "Schwab Foundation for Social Entrepreneurship",
    description:
      "Mr. Boshra was nominated for the Schwab Foundation for Social Entrepreneurship award for BLACD's practical solutions to development issues in Upper Egypt. The Director of BLACD, Mr. Maher Boshra, received an award for Social Entrepreneurship at the World Economic Forum in Sharm El-Sheikh.",
    icon: Globe,
  },
  {
    year: "2008",
    title: "Dubai International Award for Best Practices",
    description:
      "Dubai International Award for Best Practices to Improve the Living Environment in the year 2008.",
    icon: Trophy,
  },
  {
    year: "2009",
    title: "Best Practice Award — Preventing Child Labor",
    description:
      "Best Practice Award on Preventing Child Labor in Egypt by the Japan Social Development Fund on October 21, 2009.",
    icon: ShieldCheck,
  },
  {
    year: "2010",
    title: "World Habitat Award",
    description:
      'World Habitat Award 2010 for the project of "Local Housing Movement Program", presented by the Building and Social Housing Foundation in London, according to the decision of UN-HABITAT in Nairobi and the United Nations University in Tokyo.',
    icon: Home,
  },
  {
    year: "2011",
    title: "Medal of the French Republic for Human Rights",
    description:
      "Better Life Association received the Medal of the French Republic for Human Rights for the Project of Improving the Livelihood of the Fisher Folk in Minia Governorate. The award was presented by the Ambassador of the French Republic in the Arab Republic of Egypt, Mr. John, at a reception and dinner in honor of the Association attended by some media people, diplomats and representatives of civil society organizations on Monday, 10/01/2011.",
    icon: Medal,
  },
];

const Awards = () => (
  <div className="min-h-screen">
    <Navbar />

    {/* Hero */}
    <section className="pt-28 pb-16 bg-gradient-to-b from-primary/10 to-background">
      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/20 mb-6">
            <Award className="w-10 h-10 text-accent" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Awards &amp; Recognition
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Over the years, BLACD and its founder Mr.&nbsp;Maher Boshra have been recognised internationally for pioneering rights-based development in Upper&nbsp;Egypt.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-20 bg-background">
      <div className="container max-w-4xl">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

          {awards.map((award, i) => {
            const isLeft = i % 2 === 0;
            const Icon = award.icon;

            return (
              <motion.div
                key={award.year + award.title}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`relative flex items-start mb-16 last:mb-0 md:justify-${isLeft ? "start" : "end"}`}
              >
                {/* Dot on timeline */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background z-10 mt-2" />

                {/* Card */}
                <div
                  className={`ml-14 md:ml-0 md:w-[calc(50%-2.5rem)] ${
                    isLeft ? "md:mr-auto md:pr-0" : "md:ml-auto md:pl-0"
                  }`}
                >
                  <div className="rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent/15">
                        <Icon className="w-5 h-5 text-accent" />
                      </div>
                      <span className="font-display text-sm font-semibold text-accent">
                        {award.year}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-2">
                      {award.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {award.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Awards;
