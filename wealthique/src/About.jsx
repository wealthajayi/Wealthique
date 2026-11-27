import React from 'react';
import { Link } from 'react-router-dom';
function About() {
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
              
              <section className='about'>
                <h1>ABOUT WEALTHIQUE</h1>
                <span>Discover the perfect outfit. Match with Confidence. Express yourself</span>
                <p>
                Wealthique is a fashion and lifestyle inspiration platform created to redefine the way people discover, understand, and express fashion. Built on the belief that personal style is a powerful form of self-expression, Wealthique provides a space where creativity, sophistication, individuality, and elegance come together to inspire a distinctive fashion experience. Fashion is more than putting clothes together; it is an expression of personality, confidence, identity, and creativity. Every outfit tells a story, every colour communicates a feeling, and every styling choice reflects something unique about the individual wearing it. At Wealthique, we celebrate this understanding of fashion by encouraging people to explore different styles, discover new trends, experiment with combinations, and develop a personal sense of elegance.
                Our platform is designed to serve as a creative destination for individuals seeking fashion inspiration for different occasions, lifestyles, and personal preferences. Whether you are looking for a sophisticated outfit for a formal event, a comfortable yet stylish everyday look, an elegant appearance for a special occasion, or a bold combination that makes a statement, Wealthique brings together fashion ideas that help you visualise and discover your next look. <br />
                <br />
                </p>
                <h2>What Wealthique offers:</h2>

                <ol>
                    <li>Fashion Inspiration: <br />
                    Wealthique provides a carefully presented collection of fashion inspirations to help users discover outfits that reflect their interests and personalities. From modern fashion trends to timeless classics, users can explore different looks and find inspiration for their everyday styling.
                    </li> <br />
                    <li>Outfit Ideas and Combinations: <br />
                    Choosing what to wear can sometimes be challenging. Wealthique makes the experience easier by showcasing creative outfit combinations, colour coordination, clothing arrangements, and styling ideas. It helps users understand how different fashion pieces can work together to create a complete and attractive appearance.</li> <br />
                    <li>Trend Discovery: <br />
                    Fashion constantly evolves, introducing new designs, styles, colours, and creative expressions. Wealthique encourages users to stay inspired by exploring contemporary fashion trends while appreciating timeless designs that never lose their appeal.</li> <br />
                    <li>Personal Style Development: <br />
                    We believe that fashion should never be limited to copying what others wear. Wealthique encourages individuals to discover what works for their personal taste, experiment with different appearances, and develop a unique fashion identity that represents who they are.
                    </li> <br />
                    <li>Fashion For Different Occasions: <br />
                    Every occasion deserves an appropriate appearance. Wealthique offers inspiration for casual outings, formal gatherings, celebrations, parties, professional environments, and special events, helping users find styles that complement different settings.</li> <br />
                </ol>
                 </section>

         <section className='mv'>
            <div className="card">
               <div className="card__content">
                   <p className="card__title">Our Vision
                   </p>
                   <p className="card__description">To establish Wealthique as a recognised destination for fashion inspiration and creative styling, where individuals can explore their uniqueness, appreciate elegance, embrace creativity, and develop confidence in their personal appearance.</p>
                </div>
            </div>
            <div className="card">
               <div className="card__content">
                   <p className="card__title">Our Mission
                   </p>
                   <p className="card__description">Our mission is to make fashion inspiration accessible, exciting, and meaningful by providing a platform that connects creativity with personal style. We aim to encourage individuality, promote confidence, showcase diverse fashion expressions, and help people discover the beauty of dressing with intention.</p>
                </div>
            </div>

         </section>
         
         <section className='d'>
            <span>Because fashion is what you wear, but style is how you make it yours.</span>
         </section>
          <footer className='footer'>
        <h1>WEALTHIQUE</h1>
        <p>Where Style Meets Elegance</p>

        <div className='footer-links'>
          <a href="https://www.tiktok.com/@only_jewel2011"><i className="fa-brands fa-tiktok"></i></a>
          <a href="https://www.instagram.com/ajayiwealthebunoluwa/"><i className="fa-brands fa-instagram"></i></a>
          <a href=""><i className="fa-brands fa-x-twitter"></i></a>
          <a href=""><i className="fa-brands fa-facebook"></i></a>
        </div>
        </footer>
       </>
    );
}

export default About