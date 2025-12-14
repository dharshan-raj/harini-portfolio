import React, {useRef} from 'react';
import useReveal from '../hooks/useReveal';
import './Contact.css';

export default function Contact(){
  const ref = useRef();
  useReveal(ref);
  return (
    <section id="contact" className="contact reveal" ref={ref}>
      <div className="container">
        <h2>Contact</h2>
        <p className="muted">Feel free to reach out — I'll get back to you soon.</p>
        <p><strong>Email:</strong> <a href="mailto:your.email@example.com">your.email@example.com</a></p>
        <p><strong>Phone:</strong> +91-XXXXXXXXXX</p>
        <form className="contact-form" onSubmit={(e)=>{e.preventDefault(); alert('Thanks — message not actually sent in demo.')}}>
          <label className="sr-only">Your name<input name="name" aria-label="Your name" placeholder="Your name" /></label>
          <label className="sr-only">Email<input name="email" type="email" aria-label="Email" placeholder="Email" /></label>
          <label className="sr-only">Message<textarea name="message" aria-label="Message" placeholder="Message" rows={5} /></label>
          <button type="submit" className="btn primary">Send Message</button>
        </form>
      </div>
    </section>
  );
}
