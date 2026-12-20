import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import {
  FooterContainer,
  FooterLink,
  FooterLinkItem,
  FooterLinks,
  FooterNav,
  FooterText,
} from './StyledFooter';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <FooterContainer>
      <FooterNav aria-label="Footer navigation">
        <FooterLinks>
          <FooterLinkItem>
            <FooterLink to="/">{t.nav.home}</FooterLink>
          </FooterLinkItem>
          <FooterLinkItem>
            <FooterLink to="/description">{t.nav.description}</FooterLink>
          </FooterLinkItem>
          <FooterLinkItem>
            <FooterLink to="/about">{t.nav.about}</FooterLink>
          </FooterLinkItem>
          <FooterLinkItem>
            <FooterLink to="/contacts">{t.nav.contacts}</FooterLink>
          </FooterLinkItem>
        </FooterLinks>
      </FooterNav>
      <FooterText>
        &copy; {new Date().getFullYear()} {t.brand}. {t.footer.rights}
      </FooterText>
    </FooterContainer>
  );
};

export default Footer;
