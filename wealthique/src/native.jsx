import React from "react";
import pic1 from './assets/native/pic1.jpg'
import pic2 from './assets/native/pic2.jpg'
import pic3 from './assets/native/pic3.jpg'
import pic4 from './assets/native/pic4.jpg'
import pic5 from './assets/native/pic5.jpg'
import pic6 from './assets/native/pic6.jpg'
import pic7 from './assets/native/pic7.jpg'
import pic8 from './assets/native/pic8.jpg'
import pic9 from './assets/native/pic9.jpg'
import pic10 from './assets/native/pic10.jpg'
import pic11 from './assets/native/pic11.jpg'
import pic12 from './assets/native/pic12.jpg'
import pic13 from './assets/native/pic13.jpg'
import pic14 from './assets/native/pic14.jpg'
import { useNavigate } from "react-router-dom";

function Native() {
    const navigate = useNavigate()
    return(
        <>
        <section className="coop">
        <div className="up"><h1>Native Wears</h1>
        <button className="button" onClick={() => navigate("/fashion-ideas")}>Back</button>
        </div>
        <div className="cop">
        <img src={pic1} alt="" />
        <img src={pic8} alt="" />
        <img src={pic2} alt="" />
        <img src={pic9} alt="" />
        <img src={pic3} alt="" />
        <img src={pic10} alt="" />
        <img src={pic4} alt="" />
        <img src={pic11} alt="" />
        <img src={pic5} alt="" />
        <img src={pic12} alt="" />
        <img src={pic6} alt="" />
        <img src={pic13} alt="" />
        <img src={pic7} alt="" />
        <img src={pic14} alt="" />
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

export default Native;
