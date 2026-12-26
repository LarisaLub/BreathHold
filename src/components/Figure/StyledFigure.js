import styled, { keyframes } from 'styled-components';

const pulseHalo = keyframes`
  0% {
    transform: scale(0.95);
    opacity: 0.35;
  }
  50% {
    transform: scale(1.18);
    opacity: 0.16;
  }
  100% {
    transform: scale(0.95);
    opacity: 0.35;
  }
`;

export const TrainerSection = styled.section`
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: 28px 20px 44px;
  box-sizing: border-box;
`;

export const TrainerHeader = styled.div`
  text-align: center;
  margin-bottom: 24px;
`;

export const TrainerTitle = styled.h1`
  margin: 0 0 8px;
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 700;
  color: #e67e35;
  letter-spacing: -0.02em;
`;

export const TrainerSubtitle = styled.p`
  margin: 0;
  font-size: 0.9rem;
  font-weight: 400;
  color: #d47131;
`;

export const LevelTabs = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin: 22px 0 28px;
`;

export const LevelTabButton = styled.button`
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
  gap: 6px;
  border: 2px solid ${({ $active }) => ($active ? 'transparent' : '#e6d8d4')};
  background: ${({ $active }) =>
    $active
      ? 'linear-gradient(135deg, #a82e2b 0%, #d45233 52%, #e67e35 100%)'
      : '#ffffff'};
  color: ${({ $active }) => ($active ? '#ffffff' : '#2c1518')};
  padding: 9px 16px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: ${({ $active }) =>
    $active ? '0 6px 18px rgba(184, 62, 46, 0.28)' : '0 2px 6px rgba(44, 21, 24, 0.05)'};

  &:hover {
    border-color: ${({ $active }) => ($active ? 'transparent' : '#d45233')};
    transform: translateY(-1px);
  }
`;

export const LevelTabName = styled.span`
  font-size: 0.98rem;
  font-weight: 700;
  line-height: 1.2;
`;

export const LevelTabDuration = styled.span`
  font-size: 0.78rem;
  font-weight: 400;
  line-height: 1.2;
  color: ${({ $active }) => ($active ? 'rgba(255, 255, 255, 0.88)' : '#7d6469')};
`;

export const TrainerGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(270px, 0.9fr);
  gap: 28px;
  align-items: start;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

export const StageCard = styled.div`
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(8px);
  border: 1px solid #e3def2;
  border-radius: 24px;
  padding: 24px 20px 26px;
  box-shadow: 0 14px 38px rgba(20, 6, 39, 0.07);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const StyledFigure = styled.div`
  width: 100%;
  max-width: 440px;
  display: flex;
  justify-content: center;
  align-items: center;
  user-select: none;

  svg {
    width: 100%;
    height: auto;
    overflow: visible;
  }

  .ball-halo {
    transform-box: fill-box;
    transform-origin: center;
    animation: ${pulseHalo} 2s ease-in-out infinite;
  }
`;

export const ProgressInfoBar = styled.div`
  width: 100%;
  max-width: 420px;
  margin-top: 8px;
`;

export const ProgressMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  color: #4b4163;
  margin-bottom: 8px;
  font-weight: 500;
`;

export const ProgressTrack = styled.div`
  width: 100%;
  height: 8px;
  border-radius: 999px;
  background: #ebe6f5;
  overflow: hidden;
`;

export const ProgressFill = styled.div`
  height: 100%;
  width: ${({ $percent }) => `${Math.min(100, Math.max(0, $percent))}%`};
  background: linear-gradient(90deg, #5bc0be 0%, #8b5cf6 55%, #e05a6d 100%);
  border-radius: 999px;
  transition: width 0.15s linear;
`;

export const ControlsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 22px;
`;

export const PrimaryButton = styled.button`
  border: none;
  background: ${({ $running }) =>
    $running
      ? 'linear-gradient(135deg, #7f1e23 0%, #ab2f2c 100%)'
      : 'linear-gradient(135deg, #982226 0%, #c6352c 55%, #de5635 100%)'};
  color: #ffffff;
  padding: 12px 28px;
  min-width: 148px;
  border-radius: 999px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(176, 40, 38, 0.32);
  transition: transform 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 24px rgba(176, 40, 38, 0.42);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const SecondaryButton = styled.button`
  border: 1.5px solid #e4d8d6;
  background: ${({ $active }) => ($active ? '#fdf3f0' : '#ffffff')};
  color: #2c1518;
  padding: 10px 15px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover:not(:disabled) {
    border-color: #c6352c;
    background: #fdf2ef;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

export const SpaceHint = styled.p`
  margin: 14px 0 0;
  font-size: 0.8rem;
  color: #7d6469;
  text-align: center;
  line-height: 1.5;
`;

export const SafetyInlineLink = styled.a`
  color: #b0302b;
  text-decoration: underline;
  font-weight: 500;

  &:hover {
    color: #d45233;
  }
`;

export const CompletedBanner = styled.div`
  width: 100%;
  max-width: 420px;
  margin-top: 16px;
  padding: 16px 18px;
  border-radius: 16px;
  background: linear-gradient(135deg, #eef9fa 0%, #f3ecfc 100%);
  border: 1px solid #d7c7ee;
  text-align: center;

  h3 {
    margin: 0 0 6px;
    font-size: 1.08rem;
    color: #1c1038;
  }

  p {
    margin: 0 0 12px;
    font-size: 0.9rem;
    color: #4f4469;
  }
`;

export const TableCard = styled.div`
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(8px);
  border: 1px solid #e3def2;
  border-radius: 24px;
  padding: 20px;
  box-shadow: 0 14px 38px rgba(20, 6, 39, 0.07);
`;

export const TableHeader = styled.div`
  margin-bottom: 12px;
  text-align: center;

  h2 {
    margin: 0 0 4px;
    font-size: 1.12rem;
    color: #e67e35;
  }

  p {
    margin: 0;
    font-size: 0.82rem;
    color: #d47131;
  }
`;

export const TableScroll = styled.div`
  max-height: 440px;
  overflow-y: auto;
  border-radius: 14px;
  border: 1px solid #ebe6f5;
`;

export const ScheduleTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92rem;
  text-align: center;

  thead th {
    position: sticky;
    top: 0;
    background: #1d1136;
    color: #ffffff;
    padding: 10px 8px;
    font-weight: 600;
    font-size: 0.84rem;
    letter-spacing: 0.03em;
    z-index: 1;
  }

  tbody td {
    padding: 9px 8px;
    border-bottom: 1px solid #efeaf8;
  }
`;

export const ScheduleRow = styled.tr`
  cursor: pointer;
  transition: background-color 0.15s ease;
  background-color: ${({ $active, $done, $highlighted }) => {
    if ($active) return '#ddd0fa';
    if ($highlighted) return '#e9e6f0';
    if ($done) return '#faf9fd';
    return '#ffffff';
  }};
  color: ${({ $active, $done }) => {
    if ($active) return '#140627';
    if ($done) return '#8d84a3';
    return '#281d42';
  }};
  font-weight: ${({ $active, $highlighted }) => ($active ? 700 : $highlighted ? 600 : 400)};

  td:first-child {
    border-left: 3px solid
      ${({ $active, $highlighted }) => {
        if ($active) return '#7c5cbf';
        if ($highlighted) return '#9c92b3';
        return 'transparent';
      }};
  }

  &:hover {
    background-color: ${({ $active }) => ($active ? '#d5c4f8' : '#efe9fb')};
  }
`;
