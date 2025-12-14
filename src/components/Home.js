import React, {useRef} from 'react';
import useReveal from '../hooks/useReveal';
import './Home.css';
// profile photo removed from Home

export default function Home(){
  const ref = useRef();
  useReveal(ref);

  return (
    <section id="home" className="home reveal no-image" ref={ref}>
      <div className="home-inner">
        <div className="hero-text">
          <h1 className="title">Hi, I'm Harini R</h1>
          <p className="subtitle">Aspiring software developer with a strong foundation in Python, Java, and web technologies. Passionate about building user-friendly applications and exploring data analytics, cloud computing, and emerging technologies through hands-on projects.</p>
          <div className="hero-cta">
            <a href="#projects" className="btn primary">See Projects</a>
            <a href="#contact" className="btn">Contact Me</a>
          </div>
        </div>
          <div className="hero-image">
            <div className="photo-placeholder" aria-hidden="true" />
          </div>
      </div>
    </section>
  );
}
