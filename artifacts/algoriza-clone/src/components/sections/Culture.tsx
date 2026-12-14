import { motion } from "framer-motion";

export function Culture() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold font-display max-w-5xl mx-auto leading-[1.1]"
        >
          We elevate brands by creating <span className="text-primary italic">strategic</span> software that drives companies forward.
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 text-xl md:text-2xl text-muted-foreground"
        >
          Building an environment that inspires and thrives.
        </motion.p>
      </div>
    </section>
  );
}
