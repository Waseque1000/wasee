import Navbar from "@/components/Navbar";
import ProfileCard from "@/components/ProfileCard";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Tools from "@/components/Tools";
import About from "@/components/Blog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="container  -mt-40  app-layout">
        <aside className="sidebar ">
          <ProfileCard className="" />
        </aside>
        <main className="main-content">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Experience />
          <Tools />

          <Footer />
        </main>
      </div>
    </>
  );
}
