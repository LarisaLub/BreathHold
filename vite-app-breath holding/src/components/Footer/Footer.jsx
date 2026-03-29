import React from 'react';
import {FooterContainer,
  FooterText,
  FooterNav,
  FooterLinks,
  FooterLinkItem } from './StyledFooter';

const Footer = () => {
  return (
    <FooterContainer>
      <FooterNav>
        <FooterLinks>
          <FooterLinkItem href="#home"> Home </FooterLinkItem> 
          <FooterLinkItem href="#about"> About Us </FooterLinkItem>
          <FooterLinkItem href="#contact"> Contact </FooterLinkItem>
          <FooterLinkItem href="#services"> Services </FooterLinkItem>
        </FooterLinks>
        <FooterLinks>
          <FooterLinkItem href="#privacy">Privacy Policy </FooterLinkItem>
          <FooterLinkItem href="#terms">Terms of Service </FooterLinkItem>
          <FooterLinkItem href="#cookies">Cookies Policy </FooterLinkItem>
        </FooterLinks>
      </FooterNav>
      <FooterText>&copy; {new Date().getFullYear()} BreathHolding. All rights reserved.</FooterText>
    </FooterContainer>
  );
};

export default Footer;


