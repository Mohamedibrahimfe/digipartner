import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Mission() {
  return (
    <section className="py-24 relative bg-background border-t border-border/50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl lg:text-6xl font-bold font-display"
          >
            Our skilled engineers and designers build custom products tailored to your exact needs, helping you move faster and grow with confidence.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center gap-8"
          >
            <a 
              href="#contact" 
              className="group inline-flex items-center gap-3 text-primary text-xl font-medium hover:text-secondary transition-colors"
            >
              Create something with us that matters
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </a>
            
            <p className="text-muted-foreground text-lg max-w-2xl">
              Our philosophy is simple — build products around our clients' unique needs and grow together.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
