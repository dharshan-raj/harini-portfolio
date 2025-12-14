import React, {useRef} from 'react';
import useReveal from '../hooks/useReveal';
import './Projects.css';
// using external images for projects (no local placeholders required)

import qr from '../assets/project_qr.svg';
import server from '../assets/project_server.svg';
import hospital from '../assets/project_hospital.svg';
import bakery from '../assets/project_bakery.svg';
import blockchain from '../assets/project_blockchain.svg';

const items = [
  {img:qr,title:'QR Code Generator',desc:'Python app to generate and save QR codes',link:'https://github.com/yourusername/qr-generator'},
  {img:server,title:'Mini Web Server',desc:'Java-based server handling basic client requests',link:'https://github.com/yourusername/mini-web-server'},
  {img:hospital,title:'Hospital Management System',desc:'MySQL database for managing hospital records',link:'https://github.com/yourusername/hospital-db'},
  {img:bakery,title:'Bakery Website',desc:'Responsive bakery website built with React',link:'https://github.com/yourusername/bakery-site'},
  {img:blockchain,title:'Product Traceability Using Blockchain',desc:'Blockchain system for tracking product supply chain',link:'https://github.com/yourusername/blockchain-traceability'},
];

export default function Projects(){
  const ref = useRef();
  useReveal(ref);
  return (
    <section id="projects" className="projects reveal" ref={ref}>
      <div className="container">
        <h2>Projects</h2>
        <div className="projects-grid">
          {items.map((it,i)=> (
            <div className="proj-card" key={it.title} style={{transitionDelay:`${i*80}ms`}}>
              <img src={it.img} alt={it.title} />
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
              <a className="btn ghost" href={it.link} target="_blank" rel="noopener noreferrer">View</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
