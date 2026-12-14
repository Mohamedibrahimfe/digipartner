import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Ahmed Al-Ghamdi",
    role: "CEO, Retail Brand, Saudi Arabia",
    text: "NextVibe delivered our e-commerce platform on time and beyond expectations. Their team understood our market and built exactly what we needed. Highly recommended for any business in the region."
  },
  {
    id: 2,
    name: "Fatima Al-Mansoori",
    role: "Product Manager, Tech Startup, UAE",
    text: "We came to NextVibe for a custom web application and stayed for the quality of their code and communication. They moved fast, kept us updated, and the final product is something we're proud to launch."
  }
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-32 bg-card">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">What it's like to collaborate together.</h2>
            <p className="text-xl text-muted-foreground">Become partners for the long run.</p>
            
            <div className="flex gap-4 mt-12">
              <button 
                onClick={prev}
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={next}
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          <div className="lg:col-span-7 relative min-h-[300px]">
            <Quote className="w-24 h-24 text-primary/20 absolute -top-8 -left-8 z-0" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 bg-background p-8 md:p-12 rounded-3xl border border-border/50 shadow-xl"
              >
                <p className="text-xl md:text-2xl leading-relaxed mb-8 text-foreground/90 italic">
                  "{testimonials[current].text}"
                </p>
                <div>
                  <h4 className="text-xl font-bold font-display text-primary">{testimonials[current].name}</h4>
                  <span className="text-muted-foreground">{testimonials[current].role}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
