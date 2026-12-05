import React from 'react';
export default function SectionTitle({eyebrow,title,italic,description}){return <div className="section-title"><div><span className="eyebrow">{eyebrow}</span><h2>{title} <em>{italic}</em></h2></div>{description&&<p>{description}</p>}</div>}
