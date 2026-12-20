import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const FooterContainer = styled.footer`
  background-color: #c4cde8;
  color: #140627;
  padding: 20px 16px;
  text-align: center;
  border-top: 1px solid rgba(20, 6, 39, 0.08);
`;

export const FooterNav = styled.nav`
  margin-bottom: 12px;
`;

export const FooterLinks = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px 18px;
`;

export const FooterLinkItem = styled.li`
  font-size: 0.92rem;
`;

export const FooterLink = styled(Link)`
  text-decoration: none;
  color: #140627;
  padding: 5px 10px;
  border-radius: 999px;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: #a1e0e8;
    color: #000000;
  }
`;

export const FooterText = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: #362952;
`;
