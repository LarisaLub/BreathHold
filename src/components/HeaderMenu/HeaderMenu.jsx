import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import {
  BrandLink,
  BrandMark,
  HeaderBar,
  HeaderInner,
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
          <BrandMark aria-hidden="true">▽</BrandMark>
          {t.brand}
        </BrandLink>

        <nav aria-label="Main navigation">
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
            <MenuItem>
              <MenuLink to="/contacts">{t.nav.contacts}</MenuLink>
            </MenuItem>
          </MenuList>
        </nav>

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
