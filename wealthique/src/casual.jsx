import React from "react";
import picone from './assets/casual/picone.jpg'
import pictwo from './assets/casual/picthree.png'
import picthree from './assets/casual/picthree.png'
import picfour from './assets/casual/picfour.jpg'
import picfive from './assets/casual/picfive.jpg'
import picsix from './assets/casual/picsix.jpg'
import pic7 from './assets/casual/pic7.png'
import pic8 from './assets/casual/pic8.jpg'
import pic9 from './assets/casual/pic9.jpg'
import pic10 from './assets/casual/pic10.png'
import pic11 from './assets/casual/pic11.jpg'
import pic12 from './assets/casual/pic12.jpg'
import pic13 from './assets/casual/pic13.jpg'
import pic14 from './assets/casual/pic14.jpg'
import pic15 from './assets/casual/pic15.png'
import pic16 from './assets/casual/pic16.png'
import pic17 from './assets/casual/pic17.jpg'
import pic18 from './assets/casual/pic18.jpg'
import pic19 from './assets/casual/pic19.jpg'
import pic20 from './assets/casual/pic20.jpg'
import { useNavigate } from "react-router-dom";

function Casual() {
    const navigate = useNavigate()
    return(
        <>
        <section className="coop">
        <div className="up"><h1>Casual Wears</h1>
        <button className="button" onClick={() => navigate("/fashion-ideas")}>Back</button>
        </div>
        <div className="cop">
        <img src={picone} alt="" />
        <img src={pictwo} alt="" />
        <img src={picthree} alt="" />
        <img src={picfour} alt="" />
        <img src={picfive} alt="" />
        <img src={pic20} alt="" />
        <img src={pic7} alt="" />
        <img src={pic19} alt="" />
        <img src={pic9} alt="" />
        <img src={pic18} alt="" />
        <img src={pic11} alt="" />
        <img src={pic12} alt="" />
        <img src={pic13} alt="" />
        <img src={pic14} alt="" />
        <img src={pic15} alt="" />
        <img src={pic16} alt="" />
        <img src={pic17} alt="" />
        <img src={pic18} alt="" />
        <img src={pic19} alt="" />
        <img src={pic20} alt="" />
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

export default Casual;