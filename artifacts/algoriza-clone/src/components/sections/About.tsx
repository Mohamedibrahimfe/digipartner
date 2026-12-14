import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function useCountUp(end: number, duration: number = 2) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start > end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [end, duration]);

  return count;
}

export function About() {
  const yearsCount = useCountUp(5, 2);
  const growthCount = useCountUp(150, 2);

  return (
    <section id="about" className="py-24 overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold font-display leading-tight mb-8">
              Our team combines deep expertise in custom software, web applications, and AI-assisted development to deliver products that perform.
            </h2>
            <p className="text-xl text-muted-foreground">
              Fueling business growth through innovative software solutions
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-full border border-primary/20 flex items-center justify-center relative max-w-md mx-auto">
              <div className="absolute inset-4 rounded-full border border-primary/40 flex items-center justify-center">
                <div className="absolute inset-4 rounded-full bg-primary/10 flex items-center justify-center flex-col">
                  <span className="text-7xl md:text-9xl font-bold font-display text-primary">+{growthCount}%</span>
                  <span className="text-xl mt-4 font-medium uppercase tracking-widest text-muted-foreground">Yearly Growth</span>
                </div>
              </div>
              
              {/* Decorative circles */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-secondary/20 blur-xl"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-primary/20 blur-xl"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
