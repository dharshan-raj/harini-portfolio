import React, {useRef} from 'react';
import useReveal from '../hooks/useReveal';
import './Skills.css';
import s1 from '../assets/skill-html.svg';
import s2 from '../assets/skill-css.svg';
import s3 from '../assets/skill-js.svg';
import s4 from '../assets/skill-react.svg';
// node icon removed (not used) — keep imports minimal
import s6 from '../assets/skill-figma.svg';

export default function Skills(){
  const ref = useRef();
  useReveal(ref);
  const skills = [
    {img:null, name:'Python'},
    {img:null, name:'Java'},
    {img:s1, name:'HTML'},
    {img:s2, name:'CSS'},
    {img:s3, name:'JavaScript'},
    {img:s4, name:'React.js'},
    {img:null, name:'MySQL'},
    {img:null, name:'MS Excel'},
    {img:null, name:'VS Code'},
    {img:s6, name:'Figma'},
  ];
  return (
    <section id="skills" className="skills reveal" ref={ref}>
      <div className="container">
        <h2>Skills</h2>
        <p className="muted">Tools and technologies I use</p>
        <div className="skills-grid">
          {skills.map((s, i) => (
            <div key={s.name} className="skill-card" style={{transitionDelay:`${i * 80}ms`}}>
              {s.img ? <img src={s.img} alt={s.name} /> : <div style={{width:56,height:56,display:'flex',alignItems:'center',justifyContent:'center',borderRadius:8,background:'rgba(0,0,0,0.04)',color:'var(--muted)'}}>{s.name.charAt(0)}</div>}
              <div>{s.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
