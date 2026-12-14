import { motion } from "framer-motion";

const services = [
  {
    title: "Custom Software Development",
    label: "Development",
    desc: "Tailored software built around your exact business needs — from planning to delivery, designed to drive real growth.",
    image: "https://algoriza.com/wp-content/uploads/2023/09/Offshoring.jpg"
  },
  {
    title: "Web Applications",
    label: "Web Apps",
    desc: "Fast, scalable web applications and platforms that power your users, operations, and digital products.",
    image: "https://algoriza.com/wp-content/uploads/2023/09/Simple-Photo-Development-Course-Pinterest-Graphic.jpg"
  },
  {
    title: "Company Websites",
    label: "Websites",
    desc: "Modern, high-converting websites that represent your brand professionally and turn visitors into customers.",
    image: "https://algoriza.com/wp-content/uploads/2023/09/Technical-Consultation.jpg"
  },
  {
    title: "Code Review & AI Assistance",
    label: "AI & Quality",
    desc: "Senior-level code review and AI-accelerated development that keep your codebase clean, secure, and fast.",
    image: "https://algoriza.com/wp-content/uploads/2023/09/Cyber-Security.jpg"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive tech solutions tailored for modern enterprises
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl aspect-[4/3] md:aspect-square lg:aspect-[4/3] cursor-pointer"
            >
              <img 
                src={service.image} 
                alt={service.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider mb-4 w-fit">
                  {service.label}
                </span>
                <h3 className="text-3xl font-bold font-display text-white mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/80 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
