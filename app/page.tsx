import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import Credentials from "@/components/credentials/Credentials";
import Education from "@/components/education/Education";
import Experience from "@/components/experience/Experience";
import Hero from "@/components/hero/Hero";
import IntroGate from "@/components/intro/IntroGate";
import Navbar from "@/components/layout/Navbar";
import ScrollProgressTop from "@/components/ui/ScrollProgressTop";
import ProjectSection from "@/components/projects/ProjectSection";
import Statement from "@/components/statement/Statement";
import TechSystem from "@/components/tech/TechSystem";

export default function Home() {
  return (
    <>
      <IntroGate navigation={<Navbar />} hero={<Hero />}>
        <Statement />
        <TechSystem />
        <ProjectSection />
        <Experience />
        <Education />
        <Credentials />
        <About />
        <Contact />
      </IntroGate>

      <ScrollProgressTop />
    </>
  );
}
