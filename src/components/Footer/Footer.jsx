import React from 'react';
import StyledFooter from './StyledFooter';

const Footer = () => {
  const {
    FooterContainer,
    FooterText,
    FooterNav,
    FooterLinks,
    FooterLinkItem, 
  } = StyledFooter;

  return (
    <FooterContainer>
      <FooterNav>
        <FooterLinks>
          <FooterLinkItem>
            <a href="/about">About Us</a>
          </FooterLinkItem>
          <FooterLinkItem>
            <a href="/contact">Contact</a>
          </FooterLinkItem>
          <FooterLinkItem>
            <a href="/privacy">Privacy Policy</a>
          </FooterLinkItem>
        </FooterLinks>
      </FooterNav>
      <FooterText>&copy; {new Date().getFullYear()} BreathHolding. All rights reserved.</FooterText>
    </FooterContainer>
  );
};

export default Footer;


