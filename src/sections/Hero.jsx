import React from 'react';
import {motion} from 'framer-motion';
import {ArrowDown,ArrowUpRight,Sparkles} from 'lucide-react';
export default function Hero(){
 return <section className="hero section-shell" id="home">
  <div className="hero-meta"><span><i/> AVAILABLE FOR FREELANCE PROJECTS</span><span>INDEPENDENT DESIGNER / INDIA</span></div>
  <motion.div className="hero-main" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.85,delay:.2}}>
   <span className="eyebrow">GRAPHIC DESIGNER · PHOTOGRAPHER · IMAGE MAKER</span>
   <h1>Visuals with<br/><em>meaning.</em> Design<br/>with <span className="gradient-text">impact.</span></h1>
   <div className="hero-lower"><p>I create thoughtful, high-impact visuals for brands — from social media campaigns and posters to photography and detailed photo retouching.</p><a className="circle-arrow" href="#work" aria-label="Explore selected work"><ArrowDown/></a></div>
  </motion.div>
  <motion.div className="hero-orbit" animate={{rotate:360}} transition={{duration:28,repeat:Infinity,ease:'linear'}}><span>✳</span><small>IDEAS INTO VISUALS · </small></motion.div>
  <div className="hero-bottomline"><span>01 / SELECTED WORK</span><span>SCROLL TO EXPLORE ↓</span><span>© 2026</span></div>
 </section>
}
