import React,{useEffect,useState} from 'react';
import {AnimatePresence} from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Work from './sections/Work';
import About from './sections/About';
import Expertise from './sections/Expertise';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import ProjectModal from './components/ProjectModal';
export default function App(){
 const [loading,setLoading]=useState(true);const [selected,setSelected]=useState(null);
 useEffect(()=>{const t=setTimeout(()=>setLoading(false),1750);return()=>clearTimeout(t)},[]);
 return <><AnimatePresence>{loading&&<Loader key="loader" done={false}/>}</AnimatePresence><div className={loading?'app app-loading':'app'}><Navbar/><main><Hero/><Work onOpen={setSelected}/><div className="manifesto"><span className="eyebrow">THE DESIGN PHILOSOPHY</span><p>Make it clear.<br/><em>Make it matter.</em></p><span className="manifesto-star">✳</span></div><About/><Expertise/><Contact/></main><Footer/><ProjectModal project={selected} onClose={()=>setSelected(null)}/></div></>
}
