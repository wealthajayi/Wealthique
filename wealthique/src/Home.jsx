import React from 'react';
import { Link } from 'react-router-dom';
import cardone from './assets/cardone.jpg';
import cardo from './assets/cardo.png';
import cardtwo from './assets/cardtwo.jpg';
import cardt from './assets/cardt.jpg';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate()
  return (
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

      <section className="landing-page">
        <p>
          Discover inspiring fashion ideas, timeless styles and elegant looks just for you.
        </p>
      </section>

      <section className="card-grid">
        <div className="flip-card">
          <div className="flip-card-inner">
            <div className="flip-card-front">
              <img src={cardone} alt="Fashion look one" />
            </div>
            <div className="flip-card-back">
              <img src={cardo} alt="Fashion look one back" />
            </div>
          </div>
        </div>

        <div className="flip-card">
          <div className="flip-card-inner">
            <div className="flip-card-front">
              <img src={cardtwo} alt="Fashion look two" />
            </div>
            <div className="flip-card-back">
              <img src={cardt} alt="Fashion look two back" />
            </div>
          </div>
        </div>
      </section>

      <section className='home'>
        <h1>WELCOME TO WEALTHIQUE</h1>
        <p className="motto">DISCOVER YOUR STYLE. DEFINE YOUR ELEGANCE.</p>
        <p>Step into a world of timeless fasion, inspiring styles and efortless elegance. Let your style tell your story. Your destination for fashion inspirations, timeless trends and <span className='bb'>effortless sophistication. Discover new ways to express yourself, explore your personal style and make every outfit a statement</span></p>
        <h2>WHY WEALTHIQUE?</h2>
        <p className='pp'>Choose WEALTHIQUE because it gives confidence through personal style, Elegant styling ideas and Fasion for every occasion</p>
        <button className="btn-shine" onClick={() => navigate("/fashion-ideas")}>
          <span>Explore</span>
        </button>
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

export default HomePage;
