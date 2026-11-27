import React from 'react';
import { Link } from 'react-router-dom';
import sg from './assets/sg.jpg'
import color1 from './assets/color/color1.jpg'
import color2 from './assets/color/color2.jpg'
import color3 from './assets/color/color3.jpg'
import color4 from './assets/color/color4.jpg'
import color5 from './assets/color/color5.jpg'
import color6 from './assets/color/color6.png'
import color7 from './assets/color/color7.png'
import color8 from './assets/color/color8.png'
import color9 from './assets/color/color9.jpg'
import color10 from './assets/color/color10.jpg'
import color11 from './assets/color/color11.jpg'
import color12 from './assets/color/color12.jpg'
import color13 from './assets/color/color13.jpg'
import color14 from './assets/color/color14.png'
import color15 from './assets/color/color15.jpg'
import color16 from './assets/color/color16.png'
import color17 from './assets/color/color17.jpg'
import color18 from './assets/color/color18.png'
import color19 from './assets/color/color19.jpg'
import color20 from './assets/color/color20.png'


function Styleguide() {
    return(
        <>
        <nav className="navbar">
        <h2>WEALTHIQUE</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/fashion-ideas">Fashion Ideas</Link>
          <Link to="/style-guide">Style Guide</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>
      <section className="stg">
        <div className="heading">
          <h1>Dress With Confidence, Style With Elegance</h1>
          <p>Discover how to combine colours, choose the right Outfits, and create timeless Looks that expresses your Personality</p>
        </div>
        <img src={sg} alt="" />
          <span>Here are some Colour Combinations you could try</span>
      </section>
      <section className="color">
        <img src={color1} alt="" />
        <img src={color2} alt="" />
        <img src={color3} alt="" />
        <img src={color4} alt="" />
        <img src={color5} alt="" />
        <img src={color6} alt="" />
        <img src={color7} alt="" />
        <img src={color8} alt="" />
        <img src={color9} alt="" />
        <img src={color10} alt="" />
        <img src={color11} alt="" />
        <img src={color12} alt="" />
        <img src={color13} alt="" />
        <img src={color14} alt="" />
        <img src={color15} alt="" />
        <img src={color16} alt="" />
        <img src={color17} alt="" />
        <img src={color18} alt="" />
        <img src={color19} alt="" />
        <img src={color20} alt="" />
      </section>
         <footer className='footer'>
        <h1>WEALTHIQUE</h1>
        <p>Where Style Meets Elegance</p>

        <div className='footer-links'>
          <a href="https://www.tiktok.com/@only_jewel2011"><i class="fa-brands fa-tiktok"></i></a>
          <a href="https://www.instagram.com/ajayiwealthebunoluwa/"><i class="fa-brands fa-instagram"></i></a>
          <a href=""><i class="fa-brands fa-x-twitter"></i></a>
          <a href=""><i class="fa-brands fa-facebook"></i></a>
        </div>
      </footer>
        </>
    );
}

export default Styleguide;