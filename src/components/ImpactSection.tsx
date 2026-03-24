import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 12000, label: "Families to Improve Their Lives", suffix: "+" },
  { value: 30000, label: "Marginalized People Organized", suffix: "+" },
  { value: 50, label: "Target Communities", suffix: "" },
  { value: 20000, label: "Women Empowered", suffix: "+" },
  { value: 5000, label: "Children Supported", suffix: "+" },
  { value: 100, label: "Civic Institutions Improved", suffix: "+" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const start = Date.now();
          const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-3xl md:text-4xl font-bold text-primary-foreground font-display">
      {count.toLocaleString()}{suffix}
    </div>
  );
};

const ImpactSection = () => (
  <section id="impact" className="py-24 bg-primary">
    <div className="container space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center space-y-4 max-w-2xl mx-auto"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Impact & Goals</span>
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">Strategic Goals That Drive Change</h2>
        <p className="text-primary-foreground/75 text-lg">Every number represents our commitment to empowering the poorest communities in Upper Egypt.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="text-center space-y-2"
          >
            <Counter target={s.value} suffix={s.suffix} />
            <p className="text-primary-foreground/70 font-medium text-sm">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ImpactSection;
