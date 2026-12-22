import { Header } from "@/components/home/header";
import { Hero } from "@/components/home/hero";
import { Background, Contact, Projects, Research, Updates } from "@/components/home/sections";
import "./home.css";

export default function Home() {
  return (
    <div className="home" id="top">
      <Header />
      <main>
        <Hero />
        <Updates />
        <Research />
        <Projects />
        <Background />
      </main>
      <Contact />
    </div>
  );
}
