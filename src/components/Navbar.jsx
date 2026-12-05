import React,{useState} from 'react';
import {Menu,X,ArrowUpRight} from 'lucide-react';
import {motion} from 'framer-motion';
const links=[['Work','#work'],['About','#about'],['Expertise','#expertise'],['Contact','#contact']];
export default function Navbar(){
 const [open,setOpen]=useState(false);
 return <motion.header className="navbar" initial={{y:-25,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.15,duration:.65}}>
  <a className="logo" href="#home"><span className="logo-mark">M.</span><span>MEGASDHANISHWAR<small>VISUAL DESIGNER</small></span></a>
  <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
  <nav className={open?'nav-links nav-open':'nav-links'}>{links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={()=>setOpen(false)}>Let's talk <ArrowUpRight size={15}/></a></nav>
 </motion.header>
}
