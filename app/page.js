import Navbar from "@/components/Navbar";
import ProfileCard from "@/components/ProfileCard";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Tools from "@/components/Tools";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="container app-layout">
        <aside className="sidebar">
          <ProfileCard />
        </aside>
        <main className="main-content">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Tools />
          <Footer />
        </main>
      </div>
    </>
  );
}
