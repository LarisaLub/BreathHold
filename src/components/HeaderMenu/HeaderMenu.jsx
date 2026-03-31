import React from "react";
import { MenuList, MenuItem, MenuLink } from './StyledHeader';

const HeaderMenu = () => {
  return (
    <MenuList>
      <MenuItem>
        <MenuLink to="/">Головна</MenuLink>
      </MenuItem>
      <MenuItem>
        <MenuLink to="/about">Про нас</MenuLink>
      </MenuItem>
      <MenuItem>
        <MenuLink to="/services">Додаткова інформація</MenuLink>
      </MenuItem>
      <MenuItem>
        <MenuLink to="/contact">Контакти</MenuLink>
      </MenuItem>
    </MenuList>
  );
};

export default HeaderMenu;