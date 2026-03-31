import styled from "styled-components";
import { Link } from "react-router-dom";

export const MenuList = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0;
  display: flex;
  justify-content: center;
  background-color: #c4cde8;
  padding: 35px 0;
`;

export const MenuItem = styled.li`
  margin: 0 35px;
`;

export const MenuLink = styled(Link)`
  text-decoration: none;
  color: #140627;
  padding: 5px 5px;
  border-radius: 5px;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #a1e0e8;
    color: #000;
  }
`;