import styled from 'styled-components';

export const FooterContainer = styled.footer`
  background-color: #c4cde8;
  color: #140627;
  padding: 5px 5px;
  border-radius: 5px;
  text-align: center;
  transition: background-color 0.3s ease;
`;

export const FooterText = styled.p`
  margin: 0;
  font-size: 14px;
`;

export const FooterNav = styled.nav`
  margin-top: 20px;
`;

export const FooterLinks = styled.ul`
  list-style: none;
  margin: 0;
  display: flex;
  justify-content: center;
  padding: 20px 0;
`;

export const FooterLinkItem = styled.li`
  font-size: 16px;

  a {
    text-decoration: none;
    color: #140627;
    padding: 5px 5px;
    border-radius: 5px;
    transition: background-color 0.3s ease;

    &:hover {
      background-color: #a1e0e8;
      color: #000;
    }
  }
`;



  
