import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser'
import { Link } from 'react-router-dom';
import con from './assets/con.png';


function Contact() {
  const form = useRef();
  const [status, setStatus] = useState('');

const sendEmail = (e) => {
  e.preventDefault();

  setStatus('Sending...');

  emailjs.sendForm(
    'service_d5amnt6',
    'template_r07ccxj',
    form.current,
    {
      publicKey: '_L1-TvczT5hCSKvE_',
    }
  )
  .then(() => {
    setStatus('Message sent successfully!');
    form.current.reset();
  })
.catch((error) => {
  console.log('EmailJS Error:', error);
  setStatus(error.text || error.message || 'Message could not be sent.');
});
};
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

      <section className="contact">
        <div className='heading'>
          <span>GET IN TOUCH</span>
          <span className='span'>We'd Love To Hear From You</span>
          <span>Have a question, suggestion or just want to connect? We'd be delighted to hear from you.</span>
        </div>
        <img src={con} alt="" />
        <p>Send Us a Message</p>
        <form ref={form} onSubmit={sendEmail}>

  <label>Full Name</label>
  <input
    type="text"
    name="name"
    placeholder="Full Name"
    required
  />

  <label>Email</label>
  <input
    type="email"
    name="email"
    placeholder="Your Email"
    required
  />

  <label>Gender</label>
  <select name="gender">
    <option value="Male">Male</option>
    <option value="Female">Female</option>
  </select>

  <label>Your Message</label>
  <textarea
    name="message"
    placeholder="Write your message..."
    required
  ></textarea>

  <button type="submit" className="but">
    Send Message
  </button>

  <p>{status}</p>

</form>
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

export default Contact;