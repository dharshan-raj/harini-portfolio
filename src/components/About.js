import React, {useRef} from 'react';
import useReveal from '../hooks/useReveal';
import './About.css';
// photo removed from About

export default function About(){
  const ref = useRef();
  useReveal(ref);
  return (
    <section id="about" className="about reveal" ref={ref}>
      <div className="about-inner">
        <div className="about-photo">
          <div className="photo-placeholder" aria-hidden="true" />
        </div>
        <div className="about-content">
          <h2>About Me</h2>
          <p>Aspiring software developer with a strong foundation in Python, Java, and web technologies. Passionate about building user-friendly applications and exploring data analytics, cloud computing, and emerging technologies through hands-on projects.</p>
          <p><strong>Location:</strong> India</p>
          <p><strong>Contact:</strong> <a href="mailto:your.email@example.com">your.email@example.com</a> • +91-XXXXXXXXXX</p>
          <p><strong>Technical Interests:</strong> Web Development, Data Analytics, Cloud Computing, Blockchain Technology</p>
        </div>
      </div>
    </section>
  );
}
