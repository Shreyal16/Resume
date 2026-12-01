import fs from "fs";
import path from "path";
import { portfolioData } from "@/data/portfolio";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  const resumeRelative = portfolioData.personal.resumePath.replace(/^\//, "");
  const resumeFullPath = path.join(process.cwd(), "public", resumeRelative);
  const hasResume = fs.existsSync(resumeFullPath);

  return (
    <>
      <Navbar hasResume={hasResume} />
      <main id="main-content" className="flex-1 overflow-x-clip">
        <Hero hasResume={hasResume} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
