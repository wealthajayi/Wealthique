import React from 'react';
import { Link } from 'react-router-dom';
import coperate from './assets/coperate.jpg'
import casuall from './assets/casuall.jpg'
import  trad from './assets/trad.jpg'

function Fashionideas() {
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
         <section className="fi">
                <h1>CHOOSE YOUR STYLE</h1>
                <div className="fi-grid">
                  <article className="fi-item">
                    <Link to="/co-operate" className="fi-image-link">
                      <img src={coperate} alt="Co-operate wear" />
                    </Link>
                    <p>Co-operate Wears</p>
                  </article>
                  <article className="fi-item">
                    <Link to="/casual" className="fi-image-link">
                      <img src={casuall} alt="Casual wear" />
                    </Link>
                    <p>Casual Wears</p>
                  </article>
                  <article className="fi-item">
                     <Link to="/native" className="fi-image-link">
                    <img src={trad} alt="Native wear" />
                    </Link>
                    <p>Native Wears</p>
                  </article>
                </div>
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

export default Fashionideas; 