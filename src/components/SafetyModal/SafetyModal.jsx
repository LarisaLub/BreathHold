import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useLanguage } from '../../context/LanguageContext';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(20, 6, 39, 0.55);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 1000;
`;

const Dialog = styled.div`
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  background: #ffffff;
  border-radius: 24px;
  border: 1px solid #e3def2;
  padding: 28px 26px 24px;
  box-shadow: 0 24px 60px rgba(20, 6, 39, 0.25);
  box-sizing: border-box;
`;

const ModalTitle = styled.h2`
  margin: 0 0 10px;
  font-size: 1.35rem;
  color: #140627;
`;

const DisclaimerText = styled.p`
  margin: 0 0 18px;
  font-size: 0.92rem;
  line-height: 1.55;
  color: #4f4469;
  background: #f5f1fc;
  border-left: 3px solid #7c5cbf;
  padding: 10px 14px;
  border-radius: 0 12px 12px 0;
`;

const RulesList = styled.ul`
  list-style: none;
  margin: 0 0 20px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const RuleItem = styled.li`
  font-size: 0.9rem;
  line-height: 1.55;
  color: #2f2547;

  strong {
    color: #140627;
  }
`;

const ConsentLabel = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 14px;
  border-radius: 14px;
  background: #f8f6fc;
  border: 1.5px solid ${({ $checked }) => ($checked ? '#7c5cbf' : '#ddd6ee')};
  cursor: pointer;
  font-size: 0.9rem;
  line-height: 1.5;
  color: #1c1038;
  transition: border-color 0.18s ease, background-color 0.18s ease;

  input {
    margin-top: 3px;
    width: 18px;
    height: 18px;
    accent-color: #7c5cbf;
    flex-shrink: 0;
    cursor: pointer;
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
`;

const CancelBtn = styled.button`
  border: 1.5px solid #d5cee8;
  background: #ffffff;
  color: #251742;
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 0.92rem;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background: #f5f1fc;
  }
`;

const ConfirmBtn = styled.button`
  border: none;
  background: linear-gradient(135deg, #3b9ab8 0%, #6c5ce7 100%);
  color: #ffffff;
  padding: 11px 24px;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(108, 92, 231, 0.28);
  transition: opacity 0.18s ease, transform 0.18s ease;

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    box-shadow: none;
  }

  &:hover:not(:disabled) {
    transform: translateY(-1px);
  }
`;

const SafetyModal = ({ isOpen, onConfirm, onClose }) => {
  const { t } = useLanguage();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setChecked(false);
      return undefined;
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <Overlay onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="safety-modal-title">
      <Dialog onClick={(e) => e.stopPropagation()}>
        <ModalTitle id="safety-modal-title">{t.safety.modalTitle}</ModalTitle>
        <DisclaimerText>{t.safety.disclaimer}</DisclaimerText>

        <RulesList>
          {t.safety.items.map((item) => (
            <RuleItem key={item.title}>
              <strong>{item.title}:</strong> {item.text}
            </RuleItem>
          ))}
        </RulesList>

        <ConsentLabel $checked={checked}>
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
          <span>{t.safety.checkboxLabel}</span>
        </ConsentLabel>

        <Actions>
          <CancelBtn type="button" onClick={onClose}>
            {t.safety.cancelButton}
          </CancelBtn>
          <ConfirmBtn type="button" disabled={!checked} onClick={onConfirm}>
            {t.safety.confirmButton}
          </ConfirmBtn>
        </Actions>
      </Dialog>
    </Overlay>
  );
};

export default SafetyModal;
