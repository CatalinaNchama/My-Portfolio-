import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Experience from "@/components/experience"
import Education from "@/components/education"
import Projects from "@/components/projects"
import GraphicDesign from "@/components/graphic-design"
import Achievements from "@/components/achievements"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import AnimatedBackground from "@/components/animated-background"

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <GraphicDesign />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  )
}
