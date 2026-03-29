import React from "react";
import { MenuList, MenuItem, MenuLink } from './StyledHeader';

const HeaderMenu = () => {
  return (
    <MenuList>
      <MenuItem>
        <MenuLink href="#home">Головна</MenuLink>
      </MenuItem>
      <MenuItem>
        <MenuLink href="#about">Про нас</MenuLink>
      </MenuItem>
      <MenuItem>
        <MenuLink href="#services">Додаткова інформація</MenuLink>
      </MenuItem>
      <MenuItem>
        <MenuLink href="#contact">Контакти</MenuLink>
      </MenuItem>
    </MenuList>
  );
};

export default HeaderMenu;