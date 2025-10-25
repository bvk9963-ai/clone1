import React from 'react';
import './Navigation.css';

const Navigation = () => {
  return (
    <nav className="main-navigation">
      <div className="nav-left">
        <div className="logo">ALCHE</div>
      </div>
      
      <div className="nav-center">
        <a href="#news" className="nav-link">News</a>
        <a href="#works" className="nav-link">Works</a>
        <a href="#about" className="nav-link">About</a>
        <a href="#stellia" className="nav-link">stellia</a>
      </div>
      
      <div className="nav-right">
        <button className="contact-btn">Contact / Recruit</button>
      </div>
    </nav>
  );
};

export default Navigation;