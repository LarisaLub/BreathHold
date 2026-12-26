import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import {
  BrandLink,
  BrandMark,
  BrandWordAccent,
  BrandWordPrimary,
  BrandWordmark,
  HeaderBar,
  HeaderInner,
  HeaderNav,
  LangButton,
  LangSwitch,
  MenuItem,
  MenuLink,
  MenuList,
} from './StyledHeader';

const HeaderMenu = () => {
  const { lang, setLang, t } = useLanguage();

  return (
    <HeaderBar>
      <HeaderInner>
        <BrandLink to="/">
          <BrandMark aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M10.8 16.8C7.3 17.1 4.4 15.4 3 12.2C5.8 11.8 8.6 13.2 10.6 15.7Z"
                fill="#FFFFFF"
                fillOpacity="0.65"
              />
              <path
                d="M13.2 16.8C16.7 17.1 19.6 15.4 21 12.2C18.2 11.8 15.4 13.2 13.4 15.7Z"
                fill="#FFFFFF"
                fillOpacity="0.65"
              />
              <path
                d="M11.3 15.8C8.2 14.2 6.4 11.1 6.5 7.2C9.2 8.4 11.1 11.2 11.5 14.8Z"
                fill="#FFFFFF"
                fillOpacity="0.82"
              />
              <path
                d="M12.7 15.8C15.8 14.2 17.6 11.1 17.5 7.2C14.8 8.4 12.9 11.2 12.5 14.8Z"
                fill="#FFFFFF"
                fillOpacity="0.82"
              />
              <path
                d="M12 3.8C10.1 7.2 9.7 11.2 12 15.6C14.3 11.2 13.9 7.2 12 3.8Z"
                fill="#FFFFFF"
                fillOpacity="0.98"
              />
              <path
                d="M7.5 18.6Q12 20.2 16.5 18.6"
                stroke="#FFFFFF"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeOpacity="0.9"
              />
            </svg>
          </BrandMark>
          <BrandWordmark aria-label={t.brand}>
            <BrandWordPrimary>Kumbha</BrandWordPrimary>
            <BrandWordAccent>Flow</BrandWordAccent>
          </BrandWordmark>
        </BrandLink>

        <HeaderNav aria-label="Main navigation">
          <MenuList>
            <MenuItem>
              <MenuLink to="/" end>
                {t.nav.home}
              </MenuLink>
            </MenuItem>
            <MenuItem>
              <MenuLink to="/description">{t.nav.description}</MenuLink>
            </MenuItem>
            <MenuItem>
              <MenuLink to="/about">{t.nav.about}</MenuLink>
            </MenuItem>
          </MenuList>
        </HeaderNav>

        <LangSwitch role="group" aria-label="Language switch">
          <LangButton
            type="button"
            $active={lang === 'uk'}
            onClick={() => setLang('uk')}
          >
            UA
          </LangButton>
          <LangButton
            type="button"
            $active={lang === 'en'}
            onClick={() => setLang('en')}
          >
            EN
          </LangButton>
        </LangSwitch>
      </HeaderInner>
    </HeaderBar>
  );
};

export default HeaderMenu;
