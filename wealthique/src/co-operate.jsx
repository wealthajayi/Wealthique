import React from "react";
import pic1 from './assets/co-operate/pic1.jpg'
import pic2 from './assets/co-operate/pic2.jpg'
import pic3 from './assets/co-operate/pic3.jpg'
import pic4 from './assets/co-operate/pic4.png'
import pic5 from './assets/co-operate/pic5.jpg'
import pic6 from './assets/co-operate/pic6.png'
import pic7 from './assets/co-operate/pic7.jpg'
import pic8 from './assets/co-operate/pic8.jpg'
import pic9 from './assets/co-operate/pic9.jpg'
import pic10 from './assets/co-operate/pic10.jpg'
import pic11 from './assets/co-operate/pic11.jpg'
import pic12 from './assets/co-operate/pic12.jpg'
import pic13 from './assets/co-operate/pic13.jpg'
import pic14 from './assets/co-operate/pic14.jpg'
import pic15 from './assets/co-operate/pic15.jpg'
import pic16 from './assets/co-operate/pic16.png'
import pic17 from './assets/co-operate/pic17.jpg'
import pic18 from './assets/co-operate/pic18.jpg'
import pic19 from './assets/co-operate/pic19.png'
import pic20 from './assets/co-operate/pic20.jpg'
import { useNavigate } from "react-router-dom";

function Coperate() {
    const navigate = useNavigate()
    return(
        <>
        <section className="coop">
        <div className="up"><h1>Co-operate Wears</h1>
        <button className="button" onClick={() => navigate("/fashion-ideas")}>Back</button>
        </div>
        <div className="cop">
        <img src={pic1} alt="" />
        <img src={pic3} alt="" />
        <img src={pic2} alt="" />
        <img src={pic4} alt="" />
        <img src={pic7} alt="" />
        <img src={pic6} alt="" />
        <img src={pic8} alt="" />
        <img src={pic5} alt="" />
        <img src={pic9} alt="" />
        <img src={pic20} alt="" />
        <img src={pic10} alt="" />
        <img src={pic19} alt="" />
        <img src={pic11} alt="" />
        <img src={pic18} alt="" />
        <img src={pic12} alt="" />
        <img src={pic17} alt="" />
        <img src={pic13} alt="" />
        <img src={pic16} alt="" />
        <img src={pic14} alt="" />
        <img src={pic15} alt="" />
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

export default Coperate;
