import { MessageLine } from "@/components/common/morse";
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
        <MessageLine text="Updates" />
        <Updates />
        <MessageLine text="Research" />
        <Research />
        <MessageLine text="Projects" />
        <Projects />
        <MessageLine text="Experience" />
        <Background />
      </main>
      <Contact />
    </div>
  );
}
