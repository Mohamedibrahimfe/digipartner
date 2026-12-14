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

export function Stats() {
  const projects = useCountUp(120, 2);
  const clients = useCountUp(45, 2.5);

  return (
    <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 text-center divide-y md:divide-y-0 md:divide-x divide-primary-foreground/20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="py-8 md:py-0"
          >
            <div className="text-7xl md:text-9xl font-bold font-display mb-4">+{projects}</div>
            <p className="text-2xl font-medium opacity-90 uppercase tracking-widest">Projects delivered</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="py-8 md:py-0"
          >
            <div className="text-7xl md:text-9xl font-bold font-display mb-4">+{clients}</div>
            <p className="text-2xl font-medium opacity-90 uppercase tracking-widest">Happy clients</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
