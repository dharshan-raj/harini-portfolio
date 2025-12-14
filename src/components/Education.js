import React, {useRef} from 'react';
import useReveal from '../hooks/useReveal';
import './Education.css';

export default function Education(){
  const ref=useRef();
  useReveal(ref);
  return (
    <section id="education" className="education reveal" ref={ref}>
      <div className="container">
        <h2>Education</h2>
        <div className="edu-list">
          <div className="edu-item">
            <h3>Higher Secondary Education</h3>
            <p className="muted">— • 85%</p>
          </div>
          <div className="edu-item">
            <h3>Bachelor's Degree in Computer Science</h3>
            <p className="muted">Present • CGPA 8.5</p>
          </div>
        </div>
      </div>
    </section>
  );
}
