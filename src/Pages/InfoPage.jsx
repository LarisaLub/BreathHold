import React from 'react';
import styled from 'styled-components';

const PageContainer = styled.section`
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  padding: 36px 20px 52px;
  box-sizing: border-box;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #e3def2;
  border-radius: 24px;
  padding: 32px 28px;
  box-shadow: 0 14px 38px rgba(20, 6, 39, 0.06);

  h1 {
    margin: 0 0 14px;
    font-size: clamp(1.5rem, 3vw, 2rem);
    color: #140627;
  }

  p {
    margin: 0;
    font-size: 1rem;
    line-height: 1.7;
    color: #463c5e;
  }
`;

const InfoPage = ({ title, body }) => {
  return (
    <PageContainer>
      <Card>
        <h1>{title}</h1>
        <p>{body}</p>
      </Card>
    </PageContainer>
  );
};

export default InfoPage;
