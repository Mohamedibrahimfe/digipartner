import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Facebook, Linkedin } from "lucide-react";

const specializations = [
  "Custom Software",
  "Web Applications",
  "Company Websites",
  "Code Review & AI",
];

export function Hero() {
  const [currentSpec, setCurrentSpec] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    const text = specializations[currentSpec];
    
    if (isDeleting) {
      if (displayText.length === 0) {
        setIsDeleting(false);
        setCurrentSpec((prev) => (prev + 1) % specializations.length);
        timeout = setTimeout(() => {}, 500); // Pause before typing next
      } else {
        timeout = setTimeout(() => setDisplayText(text.substring(0, displayText.length - 1)), 50);
      }
    } else {
      if (displayText.length === text.length) {
        timeout = setTimeout(() => setIsDeleting(true), 2000); // Pause before deleting
      } else {
        timeout = setTimeout(() => setDisplayText(text.substring(0, displayText.length + 1)), 100);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentSpec]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Decorative Circuit Background */}
      <div className="absolute inset-0 z-0 opacity-30 dark:opacity-20 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0 scale-150 origin-top-left md:scale-100">
          <g stroke="currentColor" strokeWidth="1" fill="none" className="text-primary/50">
            <path d="M-100,200 Q100,200 200,300 T500,300 T800,400" className="animate-[dash_10s_linear_infinite]" strokeDasharray="10 10"/>
            <path d="M-50,400 Q150,400 250,500 T550,500 T850,600" className="animate-[dash_15s_linear_infinite]" strokeDasharray="15 15"/>
            <circle cx="200" cy="300" r="4" fill="currentColor" className="text-primary" />
            <circle cx="500" cy="300" r="6" fill="transparent" stroke="currentColor" className="text-primary" />
            <circle cx="250" cy="500" r="4" fill="currentColor" className="text-secondary" />
            <circle cx="800" cy="400" r="8" fill="transparent" stroke="currentColor" className="text-secondary animate-pulse" />
          </g>
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col justify-center h-full">
        <div className="grid md:grid-cols-12 gap-8 items-center mt-12 md:mt-0">
          <div className="md:col-span-11 max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] text-foreground font-display"
            >
              We're a software company specializes in{" "}
              <span className="text-primary inline-block min-h-[1.2em]">
                {displayText}
                <span className="animate-pulse inline-block w-[3px] h-[0.8em] bg-primary ml-1 align-middle"></span>
              </span>
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-12 max-w-2xl text-muted-foreground text-lg md:text-xl space-y-6"
            >
              <p>
                Based in Egypt and serving clients across the Gulf and Middle East, NextVibe turns your ideas into fast, scalable digital products.
              </p>
              <p>
                From custom software and web applications to company websites and AI-accelerated development, we build solutions that help your business grow.
              </p>
            </motion.div>
          </div>

          <div className="md:col-span-1 hidden md:flex flex-col items-center gap-6 absolute right-8 top-1/2 -translate-y-1/2">
            <div className="w-[1px] h-24 bg-border"></div>
            <a href="#" className="p-2 text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
              <Facebook className="w-5 h-5" />
            </a>
            <div className="w-[1px] h-24 bg-border"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
