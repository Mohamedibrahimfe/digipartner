import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "The Future of Offshore Development in MENA Region",
    category: "Insights",
    date: "Oct 12, 2023",
    readTime: "5 min read",
    image: "https://algoriza.com/wp-content/uploads/2023/09/Simple-Photo-Development-Course-Pinterest-Graphic.jpg"
  },
  {
    id: 2,
    title: "How Custom Software Solutions Drive Enterprise Growth",
    category: "Technology",
    date: "Sep 28, 2023",
    readTime: "8 min read",
    image: "https://algoriza.com/wp-content/uploads/2023/09/Offshoring.jpg"
  },
  {
    id: 3,
    title: "Essential Cyber Security Measures for Modern Startups",
    category: "Security",
    date: "Sep 15, 2023",
    readTime: "6 min read",
    image: "https://algoriza.com/wp-content/uploads/2023/09/Cyber-Security.jpg"
  }
];

export function Blog() {
  return (
    <section id="blog" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Latest Insights</h2>
            <p className="text-xl text-muted-foreground">Thoughts, updates, and tech trends.</p>
          </div>
          <button className="text-primary hover:text-secondary font-medium inline-flex items-center gap-2 group">
            View all posts <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-background/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-foreground">
                  {post.category}
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                <span>{post.date}</span>
                <span className="w-1 h-1 rounded-full bg-border"></span>
                <span>{post.readTime}</span>
              </div>
              
              <h3 className="text-2xl font-bold font-display group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
