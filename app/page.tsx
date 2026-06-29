import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Journey from "@/components/Journey";
import GitHubDashboard from "@/components/GitHubDashboard";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <Skills />
      <About />
      <Journey />
      <GitHubDashboard />
      <Contact />
      <Footer />
    </main>
  );
}
