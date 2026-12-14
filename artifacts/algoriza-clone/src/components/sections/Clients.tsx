import { motion } from "framer-motion";

const logos = [
  "https://algoriza.com/wp-content/uploads/2023/09/Umrahway.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/azmx.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/bocdok.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/turbo.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/stox.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/gizasystems.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/saudi-azm.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/dashop.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/justice.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/techprocesssolutions.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/tasel.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/ministry-of-health.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/egyptian-nursing-syndicate.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/engs.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/tanafos.svg",
  "https://algoriza.com/wp-content/uploads/2023/09/plugandplay.svg"
];

export function Clients() {
  return (
    <section className="py-24 overflow-hidden border-y border-border/50">
      <div className="container mx-auto px-4 md:px-8 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Who we've proudly worked with</h2>
        <p className="text-xl text-muted-foreground">Collabs based on trust only.</p>
      </div>

      <div className="relative w-full flex overflow-x-hidden">
        {/* Gradient overlays for smooth fading edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10"></div>
        
        <div className="flex animate-marquee whitespace-nowrap gap-16 items-center">
          {[...logos, ...logos].map((logo, i) => (
            <img 
              key={i} 
              src={logo} 
              alt="Client Logo" 
              className="h-12 w-auto object-contain dark:invert brightness-0 dark:brightness-200 opacity-60 hover:opacity-100 transition-opacity" 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
