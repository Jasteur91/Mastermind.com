import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { About } from './components/About.tsx';
import { Program } from './components/Program.tsx';
import { Logistics } from './components/Logistics.tsx';
import { Testimonials } from './components/Testimonials.tsx';
import { FAQ } from './components/FAQ.tsx';
import { CTA } from './components/CTA.tsx';
import { Footer } from './components/Footer.tsx';
import { ParticlesBackground } from './components/ParticlesBackground.tsx';

export function App() {
  return (
    <div className="min-h-screen bg-[#030a09] text-white overflow-x-hidden">
      {/* Noise overlay for texture */}
      <div className="noise-overlay" />
      
      {/* Animated background with logo and particles */}
      <ParticlesBackground />
      
      {/* Main content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Program />
        <Logistics />
        <Testimonials />
        <FAQ />
        <CTA />
        <Footer />
      </div>
    </div>
  );
}
