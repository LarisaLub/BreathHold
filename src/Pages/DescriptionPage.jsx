import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { useLanguage } from '../context/LanguageContext';
import {
  BREATHING_LEVELS,
  formatTime,
  getLevelTotalDuration,
} from '../data/breathingLevels';
import postureImage from '../assets/img/posture-kumbhaka.png';

const PageContainer = styled.section`
  width: 100%;
  max-width: 880px;
  margin: 0 auto;
  padding: 36px 20px 56px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid #e3def2;
  border-radius: 24px;
  padding: 32px 30px;
  box-shadow: 0 14px 38px rgba(20, 6, 39, 0.06);

  @media (max-width: 600px) {
    padding: 24px 20px;
  }
`;

const Title = styled.h1`
  margin: 0 0 16px;
  font-size: clamp(1.55rem, 3vw, 2.05rem);
  color: #140627;
  letter-spacing: -0.02em;
`;

const BodyParagraph = styled.p`
  margin: 0 0 14px;
  font-size: 0.99rem;
  line-height: 1.7;
  color: #3d3354;

  &:last-child {
    margin-bottom: 0;
  }
`;

const PranayamaLabel = styled.div`
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #6b4cb5;
  margin-bottom: 18px;
`;

const MethodStep = styled.div`
  padding-top: 22px;
  margin-top: 22px;
  border-top: 1px solid #ece6f7;

  &:first-of-type {
    padding-top: 0;
    margin-top: 0;
    border-top: none;
  }
`;

const StepTitle = styled.h2`
  margin: 0 0 14px;
  font-size: 1.2rem;
  color: #140627;
`;

const PostureLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 200px;
  gap: 24px;
  align-items: center;

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
    gap: 18px;
  }
`;

const PostureFigure = styled.figure`
  margin: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #faf9fd;
  border: 1px solid #ece6f7;
  border-radius: 18px;
  padding: 14px;

  img {
    width: 100%;
    max-width: 170px;
    height: auto;
    display: block;
    mix-blend-mode: multiply;
  }
`;

const TibetanVerse = styled.blockquote`
  margin: 0 0 14px;
  padding: 14px 18px;
  background: #f7f4fc;
  border-left: 3px solid #8b5cf6;
  border-radius: 0 14px 14px 0;
  color: #2c1e4a;
  font-size: 1.04rem;
  line-height: 1.9;

  p {
    margin: 0;
  }
`;

const SectionHeading = styled.h2`
  margin: 0 0 16px;
  font-size: 1.2rem;
  color: #140627;
`;

const LegendGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
  margin-bottom: 26px;
`;

const LegendItem = styled.div`
  background: #f8f6fc;
  border: 1px solid #e7e0f5;
  border-radius: 16px;
  padding: 16px;

  strong {
    display: inline-block;
    font-size: 0.88rem;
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
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
  margin-bottom: 26px;
`;

const LevelSummaryCard = styled.div`
  background: #f8f6fc;
  border: 1px solid #e7e0f5;
  border-radius: 16px;
  padding: 14px 16px;

  h3 {
    margin: 0 0 4px;
    font-size: 0.98rem;
    color: #140627;
  }

  p {
    margin: 0;
    font-size: 0.88rem;
    color: #52476b;
  }
`;

const SafetyCard = styled(Card)`
  border-color: #d9cef2;
  background: rgba(255, 255, 255, 0.95);
`;

const SafetyDisclaimer = styled.p`
  margin: 0 0 18px;
  font-size: 0.95rem;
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
  gap: 12px;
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
    font-size: 0.92rem;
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
  padding: 11px 26px;
  border-radius: 999px;
  box-shadow: 0 8px 20px rgba(108, 92, 231, 0.25);

  &:hover {
    opacity: 0.94;
  }
`;

const DescriptionPage = () => {
  const { t } = useLanguage();
  const { hash } = useLocation();
  const desc = t.descriptionPage;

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
        <Title>{desc.title}</Title>
        {desc.introParagraphs.map((para, idx) => (
          <BodyParagraph key={idx}>{para}</BodyParagraph>
        ))}
      </Card>

      <Card>
        <PranayamaLabel>{desc.pranayamaHeading}</PranayamaLabel>

        <MethodStep>
          <StepTitle>{desc.posture.title}</StepTitle>
          <PostureLayout>
            <div>
              <TibetanVerse lang="bo">
                {desc.posture.tibetan.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </TibetanVerse>
              <BodyParagraph>{desc.posture.text}</BodyParagraph>
            </div>
            <PostureFigure>
              <img src={postureImage} alt={desc.posture.imageAlt} />
            </PostureFigure>
          </PostureLayout>
        </MethodStep>

        <MethodStep>
          <StepTitle>{desc.concentration.title}</StepTitle>
          {desc.concentration.paragraphs.map((para, idx) => (
            <BodyParagraph key={idx}>{para}</BodyParagraph>
          ))}
        </MethodStep>

        <MethodStep>
          <StepTitle>{desc.breathingMethod.title}</StepTitle>
          <TibetanVerse lang="bo">
            {desc.breathingMethod.tibetan.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </TibetanVerse>
          <BodyParagraph>{desc.breathingMethod.text}</BodyParagraph>
        </MethodStep>
      </Card>

      <Card>
        <SectionHeading>{desc.legendTitle}</SectionHeading>
        <LegendGrid>
          {desc.legendItems.map((item) => (
            <LegendItem key={item.code}>
              <strong>{item.code}</strong>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </LegendItem>
          ))}
        </LegendGrid>

        <SectionHeading>{desc.levelsTitle}</SectionHeading>
        <LevelsList>
          {BREATHING_LEVELS.map((lvl) => (
            <LevelSummaryCard key={lvl.id}>
              <h3>
                {t.trainer.levelLabel} {lvl.id}
              </h3>
              <p>
                {lvl.rows.length} {desc.lapsWord} ·{' '}
                {formatTime(getLevelTotalDuration(lvl))}
              </p>
            </LevelSummaryCard>
          ))}
        </LevelsList>

        <ActionLink to="/">{desc.goToTrainer}</ActionLink>
      </Card>

      <SafetyCard id="safety">
        <SectionHeading>{t.safety.sectionTitle}</SectionHeading>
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
