import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-primary relative overflow-hidden text-primary-foreground">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display mb-8 leading-tight">
            Ready to work together?
          </h2>
          <p className="text-2xl md:text-3xl text-primary-foreground/80 mb-12">
            Let's get in touch, we respond fast.
          </p>
          
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 rounded-full font-bold"
            asChild
          >
            <a href="/request">Request a Service</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
