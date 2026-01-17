import { Hero } from "@/sections/hero";
import { About } from "@/sections/about";
import { Skills } from "@/sections/skills";
import { Awards } from "@/sections/awards";
import { Projects } from "@/sections/projects";
import { Experience } from "@/sections/experience";

import { Contact } from "@/sections/contact";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative w-full">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Awards />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
