import React,{useEffect} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {X,ArrowUpRight} from 'lucide-react';
export default function ProjectModal({project,onClose}){
 useEffect(()=>{if(!project)return;const fn=e=>e.key==='Escape'&&onClose();window.addEventListener('keydown',fn);document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',fn);document.body.style.overflow=''}},[project,onClose]);
 return <AnimatePresence>{project&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
  <motion.div className="project-modal" initial={{y:35,scale:.97,opacity:0}} animate={{y:0,scale:1,opacity:1}} exit={{y:20,opacity:0}} transition={{duration:.3}} onClick={e=>e.stopPropagation()}>
   <button className="modal-close" onClick={onClose} aria-label="Close project"><X/></button><img className="modal-image" src={project.image} alt={project.title}/>
   <div className="modal-copy"><span className="eyebrow">{project.client} · {project.year}</span><h2>{project.title}</h2><p>{project.description}</p><div className="modal-role">{project.role}</div></div>
  </motion.div></motion.div>}</AnimatePresence>
}
