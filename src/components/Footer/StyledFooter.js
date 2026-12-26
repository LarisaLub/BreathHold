import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const FooterContainer = styled.footer`
  background: linear-gradient(135deg, #e67e35 0%, #d45233 50%, #a82e2b 100%);
  color: rgba(255, 255, 255, 0.94);
  padding: 20px 16px;
  text-align: center;
  border-top: 1px solid rgba(255, 235, 215, 0.24);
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
  color: rgba(255, 255, 255, 0.94);
  padding: 5px 10px;
  border-radius: 999px;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.18);
    color: #ffffff;
  }
`;

export const FooterText = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: rgba(255, 245, 238, 0.86);
`;
