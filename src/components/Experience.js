import React, {useRef} from 'react';
import useReveal from '../hooks/useReveal';
import './Experience.css';

export default function Experience(){
  const ref = useRef();
  useReveal(ref);
  return (
    <section id="experience" className="experience reveal" ref={ref}>
      <div className="container">
        <h2>Experience</h2>
        <div className="exp-list">
          <div className="exp-item">
            <h3>Student Developer — Fresher</h3>
            <p className="muted">Present</p>
            <ul>
              <li>Built academic and personal projects to strengthen programming and web development skills.</li>
              <li>Gained hands-on experience with databases, frontend frameworks, and developer tools.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
