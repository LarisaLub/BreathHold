import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

export const HeaderBar = styled.header`
  background-color: #c4cde8;
  border-bottom: 1px solid rgba(20, 6, 39, 0.08);
  padding: 22px 24px;

  @media (max-width: 640px) {
    padding: 14px 16px;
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
`;

export const BrandLink = styled(NavLink)`
  text-decoration: none;
  font-size: 1.15rem;
  font-weight: 700;
  color: #140627;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  letter-spacing: -0.01em;
`;

export const BrandMark = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: linear-gradient(135deg, #7c5cbf 0%, #3b9ab8 100%);
  color: #ffffff;
  font-size: 0.85rem;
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

  @media (max-width: 640px) {
    gap: 10px;
  }
`;

export const MenuItem = styled.li`
  margin: 0;
`;

export const MenuLink = styled(NavLink)`
  text-decoration: none;
  color: #140627;
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 0.96rem;
  font-weight: 500;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: #a1e0e8;
    color: #000000;
  }

  &.active {
    background-color: #ffffff;
    color: #4f3688;
    font-weight: 600;
    box-shadow: 0 2px 8px rgba(20, 6, 39, 0.08);
  }
`;

export const LangSwitch = styled.div`
  display: inline-flex;
  background: rgba(255, 255, 255, 0.55);
  border-radius: 999px;
  padding: 3px;
  gap: 2px;
`;

export const LangButton = styled.button`
  border: none;
  background: ${({ $active }) => ($active ? '#140627' : 'transparent')};
  color: ${({ $active }) => ($active ? '#ffffff' : '#140627')};
  font-size: 0.8rem;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    background: ${({ $active }) => ($active ? '#140627' : 'rgba(20, 6, 39, 0.1)')};
  }
`;
