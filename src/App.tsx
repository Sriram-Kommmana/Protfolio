import { useEffect, useState } from 'react';
import './App.css';
import Preloader from '../src/components/Preloader';
import { AnimatePresence } from 'framer-motion';
import Particles from './blocks/Backgrounds/Particles/Particles';
import Navbar from './components/Navbar';
import Hello from './components/Hello';
import Skills from './components/Skills';
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import { ReactLenis } from 'lenis/react'

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.cursor = 'default';
      window.scrollTo(0, 0);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ReactLenis root >

      <div className='absolute sticky z-50 top-0'>
        <Navbar />         
      </div>
      <div className="relative min-h-screen bg-black cursor-none overflow-x-hidden">
        <div style={{ width: '100%', height: '100%', position: 'fixed', }} className='particles-background'>
          <Particles
            particleColors={['#ffffff', '#ffffff']}
            particleCount={500}
            particleSpread={5}
            speed={0.1}
            particleBaseSize={33}
            moveParticlesOnHover={false}
            alphaParticles={false}
            disableRotation={false}
          />
        </div>
        
        <div className='relative z-10'>
          <Hello  />
          <Skills />
        </div>
        <AnimatePresence mode='wait'>
          {isLoading && <Preloader />}
        </AnimatePresence>
        <SmoothCursor />
      </div>
    </ReactLenis>


  );
}

export default App;
