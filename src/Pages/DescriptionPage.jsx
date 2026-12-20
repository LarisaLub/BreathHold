import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { useLanguage } from '../context/LanguageContext';
import {
  BREATHING_LEVELS,
  formatTime,
  getLevelTotalDuration,
} from '../data/breathingLevels';

const PageContainer = styled.section`
  width: 100%;
  max-width: 860px;
  margin: 0 auto;
  padding: 36px 20px 52px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #e3def2;
  border-radius: 24px;
  padding: 32px 28px;
  box-shadow: 0 14px 38px rgba(20, 6, 39, 0.06);
`;

const DraftBadge = styled.span`
  display: inline-block;
  font-size: 0.82rem;
  font-weight: 600;
  color: #5b3da8;
  background: #efe8fc;
  padding: 6px 12px;
  border-radius: 999px;
  margin-bottom: 14px;
`;

const Title = styled.h1`
  margin: 0 0 12px;
  font-size: clamp(1.5rem, 3vw, 2rem);
  color: #140627;
`;

const Lead = styled.p`
  margin: 0 0 28px;
  font-size: 1rem;
  line-height: 1.65;
  color: #463c5e;
`;

const SectionHeading = styled.h2`
  margin: 24px 0 14px;
  font-size: 1.2rem;
  color: #140627;
`;

const LegendGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
`;

const LegendItem = styled.div`
  background: #f8f6fc;
  border: 1px solid #e7e0f5;
  border-radius: 16px;
  padding: 16px;

  strong {
    display: inline-block;
    font-size: 0.9rem;
    color: #ffffff;
    background: #6c5ce7;
    padding: 3px 10px;
    border-radius: 999px;
    margin-bottom: 8px;
  }

  h3 {
    margin: 0 0 6px;
    font-size: 1rem;
    color: #140627;
  }

  p {
    margin: 0;
    font-size: 0.9rem;
    line-height: 1.5;
    color: #52476b;
  }
`;

const LevelsList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
  margin-bottom: 26px;
`;

const LevelSummaryCard = styled.div`
  background: #f8f6fc;
  border: 1px solid #e7e0f5;
  border-radius: 16px;
  padding: 16px;

  h3 {
    margin: 0 0 6px;
    font-size: 1rem;
    color: #140627;
  }

  p {
    margin: 0;
    font-size: 0.9rem;
    color: #52476b;
  }
`;

const SafetyCard = styled(Card)`
  border-color: #d9cef2;
  background: rgba(255, 255, 255, 0.94);
`;

const SafetyDisclaimer = styled.p`
  margin: 0 0 18px;
  font-size: 0.96rem;
  line-height: 1.6;
  color: #44395e;
  background: #f5f1fc;
  border-left: 3px solid #7c5cbf;
  padding: 12px 16px;
  border-radius: 0 12px 12px 0;
`;

const SafetyList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const SafetyItem = styled.div`
  background: #faf9fd;
  border: 1px solid #ebe5f7;
  border-radius: 14px;
  padding: 14px 16px;

  h3 {
    margin: 0 0 6px;
    font-size: 0.98rem;
    color: #1c1038;
  }

  p {
    margin: 0;
    font-size: 0.93rem;
    line-height: 1.6;
    color: #463c5e;
  }
`;

const ActionLink = styled(Link)`
  display: inline-block;
  text-decoration: none;
  background: linear-gradient(135deg, #3b9ab8 0%, #6c5ce7 100%);
  color: #ffffff;
  font-weight: 600;
  padding: 11px 24px;
  border-radius: 999px;
  box-shadow: 0 8px 20px rgba(108, 92, 231, 0.25);

  &:hover {
    opacity: 0.94;
  }
`;

const DescriptionPage = () => {
  const { t } = useLanguage();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#safety') {
      const el = document.getElementById('safety');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  return (
    <PageContainer>
      <Card>
        <DraftBadge>{t.descriptionPage.placeholderBadge}</DraftBadge>
        <Title>{t.descriptionPage.title}</Title>
        <Lead>{t.descriptionPage.intro}</Lead>

        <SectionHeading>{t.descriptionPage.legendTitle}</SectionHeading>
        <LegendGrid>
          {t.descriptionPage.legendItems.map((item) => (
            <LegendItem key={item.code}>
              <strong>{item.code}</strong>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </LegendItem>
          ))}
        </LegendGrid>

        <SectionHeading>{t.descriptionPage.levelsTitle}</SectionHeading>
        <LevelsList>
          {BREATHING_LEVELS.map((lvl) => (
            <LevelSummaryCard key={lvl.id}>
              <h3>
                {t.trainer.levelLabel} {lvl.id}
              </h3>
              <p>
                {lvl.rows.length} {t.descriptionPage.lapsWord} ·{' '}
                {formatTime(getLevelTotalDuration(lvl))}
              </p>
            </LevelSummaryCard>
          ))}
        </LevelsList>

        <ActionLink to="/">{t.descriptionPage.goToTrainer}</ActionLink>
      </Card>

      <SafetyCard id="safety">
        <SectionHeading style={{ marginTop: 0 }}>{t.safety.sectionTitle}</SectionHeading>
        <SafetyDisclaimer>{t.safety.disclaimer}</SafetyDisclaimer>
        <SafetyList>
          {t.safety.items.map((item) => (
            <SafetyItem key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </SafetyItem>
          ))}
        </SafetyList>
      </SafetyCard>
    </PageContainer>
  );
};

export default DescriptionPage;
