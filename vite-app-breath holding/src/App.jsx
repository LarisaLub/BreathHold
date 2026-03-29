import HeaderMenu from './components/HeaderMenu';
import React from 'react';
import './index.css';
import './components/HeaderMenu/StyledHeader';
import Footer from './components/Footer';
import Figure from './components/Figure';
import { StyledApp } from './StyledApp';
import { StyledPage } from './components/StyledPage/StyledPage';




function App() {
  return (
    <StyledApp>
      <HeaderMenu /> 
      <StyledPage > 
       <Figure />
      
       </StyledPage>
      <Footer />
     
    </StyledApp>
  );
}

export default App;
