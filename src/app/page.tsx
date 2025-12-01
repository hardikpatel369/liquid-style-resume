import { LiquidEffectAnimation } from "@/components/ui/liquid-effect-animation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <LiquidEffectAnimation />
      <div className="fixed inset-0 bg-black/70 z-0 pointer-events-none" />
      <main className="relative z-10">
        <div id="hero"><Hero /></div>
        <div id="about"><About /></div>
        <div id="experience"><Experience /></div>
        <div id="projects"><Projects /></div>
        <div id="contact"><Contact /></div>
      </main>
      <footer className="relative z-10 py-6 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Hardik Patel. All rights reserved.</p>
      </footer>
    </main>
  );
}
