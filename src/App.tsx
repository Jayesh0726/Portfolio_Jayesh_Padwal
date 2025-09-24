import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis'
import { ReactLenis } from 'lenis/react';
import Project from './Pages/Project.jsx';
import Navbar from './components/Layout/Navbar.js';

// gsap.registerPlugin(ScrollTrigger);

function App() {
const lenisRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }
  
    gsap.ticker.add(update)
    
    // Add ScrollTrigger refresh after Lenis is ready
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  
    return () => {
      gsap.ticker.remove(update)
      clearTimeout(timer);
    }
  }, [])

  return (
    <div className="bg-black">
      
      
      <div className="w-[100vw] relative">
        <ReactLenis root options={{ autoRaf: false }} ref={lenisRef} />
          <Navbar/>
        <div>
          <div className='overflow-x-hidden'><Home /></div>
          
          <div className='overflow-x-hidden'><About /></div>
          <div
           className="lighteffect overflow-x-hidden h-[30rem] w-[30rem] rounded-full bg-blue-500 absolute left-[95%] top-[23%] translate-x-[-50%] translate-y-[-50%] blur-[200px]"
          ></div> 
        <Project />
        </div>
      </div>
    </div>
  );
}

export default App;
