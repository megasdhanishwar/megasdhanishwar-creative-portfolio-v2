import React from 'react';
import { motion } from 'framer-motion';
export default function Loader({done}) {
 return <motion.div className="loader-screen" initial={{opacity:1}} animate={{opacity:done?0:1}} transition={{duration:.65,ease:'easeInOut'}} style={{pointerEvents:done?'none':'all'}}>
  <div className="loader-inner"><div className="loader-monogram">M<span>.</span></div><div className="loader-name">MEGASDHANISHWAR S</div><div className="loader-track"><motion.div initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:1.35,ease:'easeInOut'}}/></div><div className="loader-caption">CREATIVE PORTFOLIO · 2026</div></div>
 </motion.div>;
}
