import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    image: "https://algoriza.com/wp-content/uploads/2025/12/00.png",
    tags: ["Web App", "Custom Software", "E-Commerce"],
  },
  {
    id: 2,
    title: "Corporate Website",
    image: "https://algoriza.com/wp-content/uploads/2025/12/1-1.png",
    tags: ["Website", "Design", "Branding"],
  },
  {
    id: 3,
    title: "SaaS Dashboard",
    image: "https://algoriza.com/wp-content/uploads/2025/09/Frame-2147208309-12.webp",
    tags: ["Web App", "SaaS", "UI/UX"],
  }
];

export function Works() {
  return (
    <section id="works" className="py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">2021–2026</span>
            <h2 className="text-4xl md:text-5xl font-bold font-display">Recent works</h2>
          </div>
          <Button variant="outline" className="rounded-full w-fit group">
            See all works
            <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="flex items-center gap-3 flex-wrap mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full border border-border text-xs text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold font-display group-hover:text-primary transition-colors">{project.title}</h3>
                <span className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary flex items-center gap-2">
                  Show project <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
