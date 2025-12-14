import React from 'react';
import './Footer.css';

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container">© {new Date().getFullYear()} Harini R — <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">GitHub</a> • <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
    </footer>
  );
}
