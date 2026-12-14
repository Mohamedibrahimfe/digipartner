import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Mission } from "@/components/sections/Mission";
import { Works } from "@/components/sections/Works";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Culture } from "@/components/sections/Culture";
import { Timeline } from "@/components/sections/Timeline";
import { Clients } from "@/components/sections/Clients";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Mission />
        <Works />
        <About />
        <Services />
        <Culture />
        <Timeline />
        <Clients />
        <Stats />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
