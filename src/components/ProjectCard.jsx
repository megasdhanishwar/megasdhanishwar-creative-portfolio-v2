import React from 'react';
import {motion} from 'framer-motion';
import {ArrowUpRight} from 'lucide-react';
export default function ProjectCard({project,index,onOpen}){
 return <motion.button className="project-card" onClick={()=>onOpen(project)} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55,delay:(index%2)*.08}}>
  <div className="project-visual"><img src={project.image} alt={project.title} loading="lazy"/><span className="project-view"><ArrowUpRight size={21}/></span></div>
  <div className="project-info"><div><span className="project-client">{project.client}</span><h3>{project.title}</h3></div><span className="project-year">{project.year}</span></div>
 </motion.button>
}
