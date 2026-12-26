import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

export const HeaderBar = styled.header`
  background: linear-gradient(135deg, #a82e2b 0%, #d45233 52%, #e67e35 100%);
  border-bottom: 1px solid rgba(255, 235, 215, 0.24);
  box-shadow: 0 4px 18px rgba(168, 46, 43, 0.2);
  padding: 22px 24px;

  @media (max-width: 768px) {
    padding: 14px 16px 16px;
  }

  @media (max-width: 380px) {
    padding: 12px 12px 14px;
  }
`;

export const HeaderInner = styled.div`
  max-width: 1080px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    row-gap: 16px;
    column-gap: 12px;
  }
`;

export const BrandLink = styled(NavLink)`
  text-decoration: none;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  gap: 9px;

  @media (max-width: 768px) {
    order: 1;
    gap: 7px;
  }
`;

export const BrandWordmark = styled.span`
  display: inline-flex;
  align-items: baseline;
  line-height: 1;
`;

export const BrandWordPrimary = styled.span`
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 1.46rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #ffffff;

  @media (max-width: 768px) {
    font-size: 1.3rem;
  }
`;

export const BrandWordAccent = styled.span`
  font-family: 'Dancing Script', cursive;
  font-size: 1.56rem;
  font-weight: 600;
  color: #ffe8c2;
  margin-left: 1px;

  @media (max-width: 768px) {
    font-size: 1.38rem;
  }
`;

export const BrandMark = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 240, 224, 0.35);
  color: #ffffff;
  box-shadow: 0 3px 10px rgba(90, 18, 16, 0.18);

  svg {
    width: 22px;
    height: 22px;
    display: block;
  }

  @media (max-width: 768px) {
    width: 30px;
    height: 30px;

    svg {
      width: 20px;
      height: 20px;
    }
  }
`;

export const HeaderNav = styled.nav`
  @media (max-width: 768px) {
    order: 3;
    width: 100%;
    display: flex;
    justify-content: center;
  }
`;

export const MenuList = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 24px;

  @media (max-width: 768px) {
    flex-wrap: nowrap;
    gap: 18px;
  }

  @media (max-width: 460px) {
    gap: 14px;
  }

  @media (max-width: 360px) {
    gap: 8px;
  }
`;

export const MenuItem = styled.li`
  margin: 0;
  flex-shrink: 0;
`;

export const MenuLink = styled(NavLink)`
  display: inline-block;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.94);
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 0.96rem;
  font-weight: 500;
  white-space: nowrap;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.18);
    color: #ffffff;
  }

  &.active {
    background-color: #ffffff;
    color: #a82e2b;
    font-weight: 700;
    box-shadow: 0 3px 10px rgba(90, 18, 16, 0.18);
  }

  @media (max-width: 768px) {
    padding: 8px 14px;
    font-size: 0.9rem;
  }

  @media (max-width: 460px) {
    padding: 7px 11px;
    font-size: 0.85rem;
  }

  @media (max-width: 360px) {
    padding: 6px 8px;
    font-size: 0.78rem;
  }
`;

export const LangSwitch = styled.div`
  display: inline-flex;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.32);
  border-radius: 999px;
  padding: 3px;
  gap: 2px;

  @media (max-width: 768px) {
    order: 2;
    padding: 2px;
    gap: 1px;
  }
`;

export const LangButton = styled.button`
  border: none;
  background: ${({ $active }) => ($active ? '#ffffff' : 'transparent')};
  color: ${({ $active }) => ($active ? '#a82e2b' : 'rgba(255, 255, 255, 0.94)')};
  font-size: 0.8rem;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    background: ${({ $active }) => ($active ? '#ffffff' : 'rgba(255, 255, 255, 0.18)')};
  }

  @media (max-width: 768px) {
    font-size: 0.72rem;
    padding: 4px 8px;
    line-height: 1.1;
  }
`;
