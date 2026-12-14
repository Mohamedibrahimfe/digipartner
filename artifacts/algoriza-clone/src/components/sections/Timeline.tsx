import { motion } from "framer-motion";

const milestones = [
  { year: "2021", title: "Founded", desc: "NextVibe started its journey in Cairo" },
  { year: "2022", title: "First clients", desc: "Delivered first web projects for local brands" },
  { year: "2023", title: "Gulf expansion", desc: "Began serving clients in the Gulf region" },
  { year: "2024", title: "Product portfolio", desc: "Launched e-commerce and SaaS platforms" },
  { year: "2025", title: "AI practice", desc: "Added AI-assisted development and code review" },
  { year: "2026", title: "Scaling up", desc: "Serving clients worldwide with a growing team" },
];

export function Timeline() {
  return (
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-4xl md:text-5xl font-bold font-display text-center mb-20">Growth Journey</h2>
        
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border hidden md:block -translate-y-1/2"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
            {milestones.map((item, index) => (
              <motion.div 
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative text-center"
              >
                {/* Dot */}
                <div className="w-6 h-6 rounded-full border-4 border-background bg-primary mx-auto mb-6 relative z-10 hidden md:block"></div>
                
                <div className="bg-card p-6 rounded-2xl border border-border/50 hover:border-primary/50 transition-colors">
                  <h3 className="text-3xl font-bold text-primary font-display mb-2">{item.year}</h3>
                  <h4 className="font-bold text-foreground mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
