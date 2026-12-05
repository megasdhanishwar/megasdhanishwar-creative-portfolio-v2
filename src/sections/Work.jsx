import React,{useMemo,useState} from 'react';
import {motion,AnimatePresence} from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import {projects,categories} from '../data/projects';
export default function Work({onOpen}){
 const [active,setActive]=useState('All Work');
 const filtered=useMemo(()=>active==='All Work'?projects:projects.filter(p=>p.category===active),[active]);
 return <section className="work-section section-shell" id="work"><SectionTitle eyebrow="01 / SELECTED PROJECTS" title="A few things" italic="I've made." description="A collection of brand-focused creatives, campaign visuals and image-making. Explore by category to see the range."/>
  <div className="tabs" role="tablist" aria-label="Filter projects">{categories.map((c,i)=><button role="tab" aria-selected={active===c} className={active===c?'tab active':'tab'} onClick={()=>setActive(c)} key={c}>{c}<small>{c==='All Work'?projects.length:projects.filter(p=>p.category===c).length}</small></button>)}</div>
  <motion.div layout className="project-grid"><AnimatePresence mode="popLayout">{filtered.map((p,i)=><ProjectCard key={p.id} project={p} index={i} onOpen={onOpen}/>)}</AnimatePresence></motion.div>
  <p className="work-footnote">A GROWING COLLECTION — MORE SELECTED WORK COMING SOON</p>
 </section>
}
