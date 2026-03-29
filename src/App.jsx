import HeaderMenu from './components/HeaderMenu';
import React from 'react';
import './index.css';
import './components/HeaderMenu/StyledHeader';
import Footer from './components/Footer';
import Figure from './components/Figure';
//import { StyledFooter } from './components/Footer/StyledFooter';
import { StyledApp } from './StyledApp';
//import { StyledFigure } from './components/Figure/StyledFigure';
//import { StyledPage } from './components/StyledPage/StyledPage'; 
//import StyledFooter from './components/Footer/StyledFooter'; 
//import StyledHeader from './components/HeaderMenu/StyledHeader';
//import StyledMenu from './components/HeaderMenu/StyledMenu';
//import StyledMenuItem from './components/HeaderMenu/StyledMenuItem';
//
//import { StyledFigure } from './components/Figure/StyledFigure';
import { StyledPage } from './components/StyledPage/StyledPage';
//import { StyledFooter } from './components/Footer/StyledFooter'; // Ensure this matches the actual export in `StyledFooter.js`
//import { StyledHeader } from './components/HeaderMenu/StyledHeader';
//import { StyledMenu } from './components/HeaderMenu/StyledMenu'; // Check if this file exists
//import { StyledMenuItem } from './components/HeaderMenu/StyledMenuItem'; // Check if this file exists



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
