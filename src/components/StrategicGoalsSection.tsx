import { motion } from "framer-motion";
import { Target, Home, GraduationCap, Users, ShieldCheck, Leaf, Building, DollarSign, Monitor, FileText } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const goal1Sub = [
  {
    id: "1-1",
    icon: Home,
    title: "12,000 families in 50 communities improved their life",
    items: [
      "8 of the local governmental executive institutions (Health, education, social solidarity, irrigation, ministry of endowment, infrastructure, water and sanitation, local units) are able to provide high quality services for marginalized poor people",
      "Improved 100 civic institutions to be able to adopt marginalized poor people issues",
      "5000 families are able to get affordable and decent house",
      "Improve the educational level of 3000 children through sending the dropped out children back to school or/and to get them the opportunity to have school access for the first time. 2000 women have successfully finished their literacy program.",
      "2000 female and male youth in the targeted communities have the opportunity and the ability to improve their own economic status",
    ],
  },
  {
    id: "1-2",
    icon: Users,
    title: "30,000 marginalized poor people in 50 communities will be able to organize themselves in independent bodies that represent their constituencies' interest and requests",
    items: [
      "Improve the ability of BLACD target groups of fishermen, quarries labors, small farmers, and women to advocate for their rights",
      "Establish independent bodies that advocate for members' rights of fishermen, quarries labors, small farmers, and other marginalized people",
      "Establish and build the capacity of women bodies that advocate for their members",
    ],
  },
  {
    id: "1-3",
    icon: ShieldCheck,
    title: "5,000 children and 20,000 women are enjoying their rights and get protected against all types of violence",
    items: [
      "Women and their families in the targeted communities have the awareness towards women and children rights and work to protect them from physical and psychological violence",
      "Different stakeholders in the targeted communities (midwives, religious leaders, media, families) adopt women and children issues",
      "Improve the capacity of 20 local community development associations to adopt women and children issues and put these issues on their working agenda",
    ],
  },
  {
    id: "1-4",
    icon: Leaf,
    title: "Empower 15 local target communities to best use of their local natural resources that reduce poverty",
    items: [
      "Increase the opportunities to use alternatives and appropriate technologies to better use natural resources (solar water heaters, environment friendly ovens, appropriate latrines, natural organic agriculture, better use of water, conflict resolution)",
      "Research centers adopt the issues of better use of the natural resources",
      "Improve the housing conditions of 5000 families in the targeted communities",
    ],
  },
  {
    id: "1-5",
    icon: GraduationCap,
    title: "Build the capacity of 100 local communities to practice right-based approaches, citizenship, and participation",
    items: [
      "The targeted communities are aware of their citizen rights",
      "Improve the capacity of 20 Local popular councils members in 20 communities to better perform their roles and responsibility",
      "Build the capacity of 100 local communities to be able to practice the right based approaches, citizenship, participation for the first time",
    ],
  },
];

const goal2Sub = [
  {
    id: "2-1",
    icon: DollarSign,
    title: "BLACD plans for financial sustainability and diversity of resources — 30% increase in resources per year",
    items: [
      "Improve BLACD staff capacity to be able to assess its organizational capacity and future development",
      "Business sector participate effectively in achieving BLACD mission",
      "BLACD has income generating projects that ensure its own revenue",
    ],
  },
  {
    id: "2-2",
    icon: Users,
    title: "BLACD has a unit that effectively recruits, manages and motivates volunteers",
    items: [
      "BLACD has effective volunteers management unit",
      "BLACD has the capacity to play an intermediary role of support to primary-stratum (community-based) NGOs and individuals",
      "BLACD has the capable staff who have the skills to implement its programs in good quality",
      "BLACD has the information technology tools and skills",
    ],
  },
  {
    id: "2-3",
    icon: FileText,
    title: "BLACD has written policies and procedures that increase its effectiveness",
    items: [
      "BLACD has written financial, administration and information policies and procedures systems that increase its effectiveness",
      "BLACD maintains a database of its clients, partners, donors, consultant expertises that is regularly updated and available to stakeholders",
      "BLACD has a web site that is regularly used and updated",
    ],
  },
];

interface GoalBlockProps {
  number: string;
  title: string;
  description: string;
  subGoals: typeof goal1Sub;
  delay?: number;
}

const GoalBlock = ({ number, title, description, subGoals, delay = 0 }: GoalBlockProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-6"
  >
    <div className="flex items-start gap-4">
      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary text-primary-foreground font-bold text-lg shrink-0 font-display">
        {number}
      </div>
      <div className="space-y-2">
        <h3 className="text-xl md:text-2xl font-bold text-foreground font-display">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>

    <Accordion type="multiple" className="space-y-2">
      {subGoals.map((sg) => {
        const Icon = sg.icon;
        return (
          <AccordionItem
            key={sg.id}
            value={sg.id}
            className="border border-border/50 rounded-lg px-4 bg-secondary/30"
          >
            <AccordionTrigger className="hover:no-underline gap-3 text-left">
              <div className="flex items-start gap-3">
                <Icon className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground text-sm font-medium">{sg.title}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-3 pl-8">
                {sg.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-muted-foreground text-sm leading-relaxed">
                    <span className="text-accent font-bold mt-0.5 shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  </motion.div>
);

const StrategicGoalsSection = () => (
  <section id="strategic-goals" className="py-24 bg-secondary/20">
    <div className="container space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center space-y-4 max-w-3xl mx-auto"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">
          Strategic Goals
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground font-display">
          Our Roadmap for Lasting Impact
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          BLACD's strategic plan outlines concrete, measurable goals to empower communities and strengthen our organizational capacity for sustainable change.
        </p>
      </motion.div>

      <GoalBlock
        number="1"
        title="Empower Communities"
        description="Empower the poorest people in BLACD target communities to be able to enjoy their rights and to positively participate in community issues."
        subGoals={goal1Sub}
        delay={0.1}
      />

      <GoalBlock
        number="2"
        title="Strengthen BLACD"
        description="Empower BLACD with the financial and human resources that ensure its ability to achieve its mission and be able to introduce development models for others to follow."
        subGoals={goal2Sub}
        delay={0.2}
      />
    </div>
  </section>
);

export default StrategicGoalsSection;
