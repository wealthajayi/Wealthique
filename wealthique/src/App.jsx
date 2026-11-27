import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";


import HomePage from "./Home";
import Fashionideas from "./FashionIdeas";
import Styleguide from "./StyleGuide";
import About from "./About";
import Contact from "./Contact";
import Coperate from "./co-operate";
import Casual from "./casual";
import Native from './native'


function App() {


  return (

    <BrowserRouter>
      <Routes>

        <Route path="/" element={<HomePage />} />

        <Route path="/fashion-ideas" element={<Fashionideas />} />

        <Route path="/style-guide" element={<Styleguide />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/co-operate" element={<Coperate />} />

        <Route path="/casual" element={<Casual />} />

        <Route path="/native" element={<Native />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;

