import HeaderMenu from './components/HeaderMenu';
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './index.css';
import './components/HeaderMenu/StyledHeader';
import Footer from './components/Footer';

// Pages
import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import Contact from './Pages/Contact';

import { StyledApp } from './StyledApp';
import { StyledPage } from './components/StyledPage/StyledPage';

function App() {
  return (
    <StyledApp>
      <HeaderMenu /> 
      <StyledPage> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </StyledPage>
      <Footer />
    </StyledApp>
  );
}

export default App;
