import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BREATHING_LEVELS,
  formatTime,
  getLevelTotalDuration,
  getRowDuration,
} from '../../data/breathingLevels';
import { useLanguage } from '../../context/LanguageContext';
import { playPhaseCue, unlockAudio } from '../../utils/sound';
import SafetyModal from '../SafetyModal/SafetyModal';
import {
  CompletedBanner,
  ControlsRow,
  LevelTabButton,
  LevelTabDuration,
  LevelTabName,
  LevelTabs,
  PrimaryButton,
  ProgressFill,
  ProgressInfoBar,
  ProgressMeta,
  ProgressTrack,
  ScheduleRow,
  ScheduleTable,
  SecondaryButton,
  SpaceHint,
  SafetyInlineLink,
  StageCard,
  StyledFigure,
  TableCard,
  TableHeader,
  TableScroll,
  TrainerGrid,
  TrainerHeader,
  TrainerSection,
  TrainerSubtitle,
  TrainerTitle,
} from './StyledFigure';

// Inverted equilateral triangle vertices inside viewBox="0 0 440 385"
// Side length = 300px, height = 259.8px
const V_TOP_LEFT = { x: 70, y: 65 };
const V_TOP_RIGHT = { x: 370, y: 65 };
const V_BOTTOM = { x: 220, y: 324.8 };

const PHASE_COLORS = {
  inhale: '#3b9ab8',
  hold: '#8b5cf6',
  exhale: '#e05a6d',
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function getRowStartTime(rows, targetIndex) {
  let sum = 0;
  for (let i = 0; i < targetIndex && i < rows.length; i += 1) {
    sum += getRowDuration(rows[i]);
  }
  return sum;
}

function computeTrainerState(rows, elapsedSeconds) {
  const totalDuration = rows.reduce((sum, r) => sum + getRowDuration(r), 0);

  if (elapsedSeconds >= totalDuration) {
    const lastIdx = rows.length - 1;
    const lastRow = rows[lastIdx];
    return {
      isCompleted: true,
      rowIndex: lastIdx,
      row: lastRow,
      phase: 'exhale',
      phaseProgress: 1,
      phaseRemaining: 0,
      ballX: V_BOTTOM.x,
      ballY: V_BOTTOM.y,
    };
  }

  let acc = 0;
  let rowIndex = 0;
  for (let i = 0; i < rows.length; i += 1) {
    const rowDur = getRowDuration(rows[i]);
    if (elapsedSeconds < acc + rowDur) {
      rowIndex = i;
      break;
    }
    acc += rowDur;
  }

  const row = rows[rowIndex];
  const timeInRow = Math.max(0, elapsedSeconds - acc);

  let phase = 'inhale';
  let phaseElapsed = timeInRow;
  let phaseDuration = row.inhale;
  let startVertex = V_BOTTOM;
  let endVertex = V_TOP_LEFT;

  if (timeInRow < row.inhale) {
    phase = 'inhale';
    phaseElapsed = timeInRow;
    phaseDuration = row.inhale;
    startVertex = V_BOTTOM;
    endVertex = V_TOP_LEFT;
  } else if (timeInRow < row.inhale + row.hold) {
    phase = 'hold';
    phaseElapsed = timeInRow - row.inhale;
    phaseDuration = row.hold;
    startVertex = V_TOP_LEFT;
    endVertex = V_TOP_RIGHT;
  } else {
    phase = 'exhale';
    phaseElapsed = timeInRow - row.inhale - row.hold;
    phaseDuration = row.exhale;
    startVertex = V_TOP_RIGHT;
    endVertex = V_BOTTOM;
  }

  const phaseProgress = Math.min(1, Math.max(0, phaseElapsed / phaseDuration));
  const phaseRemaining = Math.max(1, Math.ceil(phaseDuration - phaseElapsed));

  return {
    isCompleted: false,
    rowIndex,
    row,
    phase,
    phaseProgress,
    phaseRemaining,
    ballX: lerp(startVertex.x, endVertex.x, phaseProgress),
    ballY: lerp(startVertex.y, endVertex.y, phaseProgress),
  };
}

const SAFETY_STORAGE_KEY = 'breathhold_safety_accepted';

const Figure = () => {
  const { t } = useLanguage();
  const [levelIndex, setLevelIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [safetyAccepted, setSafetyAccepted] = useState(() => {
    try {
      return window.localStorage.getItem(SAFETY_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [showSafetyModal, setShowSafetyModal] = useState(false);

  const lastFrameRef = useRef(null);
  const lastCueKeyRef = useRef(null);
  const activeRowRef = useRef(null);
  const tableScrollRef = useRef(null);

  const level = BREATHING_LEVELS[levelIndex];
  const totalDuration = useMemo(() => getLevelTotalDuration(level), [level]);

  const state = useMemo(
    () => computeTrainerState(level.rows, elapsedSeconds),
    [level.rows, elapsedSeconds]
  );

  // Smooth 60fps animation loop
  useEffect(() => {
    if (!isRunning) {
      lastFrameRef.current = null;
      return undefined;
    }

    let frameId;
    const tick = (now) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const delta = Math.min(0.25, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      setElapsedSeconds((prev) => Math.min(totalDuration, prev + delta));

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isRunning, totalDuration]);

  useEffect(() => {
    if (isRunning && elapsedSeconds >= totalDuration) {
      setIsRunning(false);
    }
  }, [isRunning, elapsedSeconds, totalDuration]);

  // Play gentle sound cue on phase change or completion
  useEffect(() => {
    if (!soundEnabled) return;

    if (state.isCompleted) {
      const doneKey = `${levelIndex}-complete`;
      if (lastCueKeyRef.current !== doneKey) {
        lastCueKeyRef.current = doneKey;
        playPhaseCue('complete');
      }
      return;
    }

    if (!isRunning) return;

    const cueKey = `${levelIndex}-${state.rowIndex}-${state.phase}`;
    if (lastCueKeyRef.current !== cueKey) {
      lastCueKeyRef.current = cueKey;
      playPhaseCue(state.phase);
    }
  }, [isRunning, soundEnabled, levelIndex, state.rowIndex, state.phase, state.isCompleted]);

  // Keep active table row visible inside the table scroll container
  useEffect(() => {
    const container = tableScrollRef.current;
    const rowEl = activeRowRef.current;
    if (!container || !rowEl) return;

    const rowTop = rowEl.offsetTop;
    const rowBottom = rowTop + rowEl.offsetHeight;
    const viewTop = container.scrollTop;
    const viewBottom = viewTop + container.clientHeight;

    if (rowTop < viewTop + 36) {
      container.scrollTo({ top: Math.max(0, rowTop - 44), behavior: 'smooth' });
    } else if (rowBottom > viewBottom) {
      container.scrollTo({ top: rowBottom - container.clientHeight + 8, behavior: 'smooth' });
    }
  }, [state.rowIndex, levelIndex]);

  // Keep screen awake on mobile devices while session is active
  useEffect(() => {
    if (!isRunning || typeof navigator === 'undefined' || !navigator.wakeLock) {
      return undefined;
    }

    let wakeLock = null;
    let active = true;

    const requestLock = async () => {
      try {
        const lock = await navigator.wakeLock.request('screen');
        if (active) {
          wakeLock = lock;
        } else {
          lock.release().catch(() => {});
        }
      } catch {
        // Ignore if battery saver or browser disallows wake lock
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && active) {
        requestLock();
      }
    };

    requestLock();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      active = false;
      document.removeEventListener('visibilitychange', handleVisibility);
      if (wakeLock) {
        wakeLock.release().catch(() => {});
      }
    };
  }, [isRunning]);

  const handleToggleStart = useCallback(() => {
    if (!isRunning && !safetyAccepted) {
      setShowSafetyModal(true);
      return;
    }

    unlockAudio();
    if (state.isCompleted) {
      lastCueKeyRef.current = null;
      setElapsedSeconds(0);
      setIsRunning(true);
      return;
    }
    setIsRunning((prev) => !prev);
  }, [isRunning, safetyAccepted, state.isCompleted]);

  const handleConfirmSafety = useCallback(() => {
    try {
      window.localStorage.setItem(SAFETY_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
    setSafetyAccepted(true);
    setShowSafetyModal(false);
    unlockAudio();
    if (state.isCompleted) {
      lastCueKeyRef.current = null;
      setElapsedSeconds(0);
    }
    setIsRunning(true);
  }, [state.isCompleted]);

  // Spacebar shortcut for start/pause
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code !== 'Space') return;
      const tag = e.target?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(tag)) return;
      e.preventDefault();
      handleToggleStart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleToggleStart]);

  const handleSelectLevel = (idx) => {
    setIsRunning(false);
    setLevelIndex(idx);
    setElapsedSeconds(0);
    lastCueKeyRef.current = null;
  };

  const handleReset = () => {
    setIsRunning(false);
    setElapsedSeconds(0);
    lastCueKeyRef.current = null;
  };

  const handleJumpToRow = (targetIdx) => {
    const clamped = Math.max(0, Math.min(level.rows.length - 1, targetIdx));
    lastCueKeyRef.current = null;
    setElapsedSeconds(getRowStartTime(level.rows, clamped));
  };

  const activeColor = PHASE_COLORS[state.phase];
  const hasStarted = elapsedSeconds > 0 && !state.isCompleted;
  const progressPercent = totalDuration > 0 ? (elapsedSeconds / totalDuration) * 100 : 0;

  let startButtonLabel = t.trainer.start;
  if (isRunning) {
    startButtonLabel = t.trainer.pause;
  } else if (state.isCompleted) {
    startButtonLabel = t.trainer.repeatLevel;
  } else if (hasStarted) {
    startButtonLabel = t.trainer.resume;
  }

  let centerStatusLabel = t.trainer.phases[state.phase];
  if (!isRunning && elapsedSeconds === 0) {
    centerStatusLabel = t.trainer.ready;
  } else if (!isRunning && !state.isCompleted) {
    centerStatusLabel = `${t.trainer.paused} · ${t.trainer.phases[state.phase]}`;
  } else if (state.isCompleted) {
    centerStatusLabel = t.trainer.completedTitle;
  }

  const activeLineStart =
    state.phase === 'inhale'
      ? V_BOTTOM
      : state.phase === 'hold'
      ? V_TOP_LEFT
      : V_TOP_RIGHT;

  return (
    <TrainerSection>
      <TrainerHeader>
        <TrainerTitle>{t.trainer.title}</TrainerTitle>
        <TrainerSubtitle>{t.trainer.subtitle}</TrainerSubtitle>
      </TrainerHeader>

      <LevelTabs role="tablist" aria-label={t.trainer.levelLabel}>
        {BREATHING_LEVELS.map((lvl, idx) => (
          <LevelTabButton
            key={lvl.id}
            type="button"
            role="tab"
            aria-selected={idx === levelIndex}
            $active={idx === levelIndex}
            onClick={() => handleSelectLevel(idx)}
          >
            <LevelTabName>
              {t.trainer.levelLabel} {lvl.id}
            </LevelTabName>
            <LevelTabDuration $active={idx === levelIndex}>
              ({Math.round(getLevelTotalDuration(lvl) / 60)} {t.trainer.minShort})
            </LevelTabDuration>
          </LevelTabButton>
        ))}
      </LevelTabs>

      <TrainerGrid>
        <StageCard>
          <StyledFigure>
            <svg
              viewBox="0 0 440 385"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label={t.trainer.title}
            >
              {/* Base triangle contour */}
              <polygon
                points={`${V_BOTTOM.x},${V_BOTTOM.y} ${V_TOP_LEFT.x},${V_TOP_LEFT.y} ${V_TOP_RIGHT.x},${V_TOP_RIGHT.y}`}
                stroke="#DFBFE4"
                strokeWidth="16"
                strokeLinejoin="round"
                fill="rgba(244, 238, 252, 0.45)"
              />

              {/* Completed edges in the current lap */}
              {(state.phase === 'hold' || state.phase === 'exhale' || state.isCompleted) && (
                <line
                  x1={V_BOTTOM.x}
                  y1={V_BOTTOM.y}
                  x2={V_TOP_LEFT.x}
                  y2={V_TOP_LEFT.y}
                  stroke={PHASE_COLORS.inhale}
                  strokeOpacity="0.45"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
              )}
              {(state.phase === 'exhale' || state.isCompleted) && (
                <line
                  x1={V_TOP_LEFT.x}
                  y1={V_TOP_LEFT.y}
                  x2={V_TOP_RIGHT.x}
                  y2={V_TOP_RIGHT.y}
                  stroke={PHASE_COLORS.hold}
                  strokeOpacity="0.45"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
              )}
              {state.isCompleted && (
                <line
                  x1={V_TOP_RIGHT.x}
                  y1={V_TOP_RIGHT.y}
                  x2={V_BOTTOM.x}
                  y2={V_BOTTOM.y}
                  stroke={PHASE_COLORS.exhale}
                  strokeOpacity="0.45"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
              )}

              {/* Active progress trace along current side */}
              {!state.isCompleted && (isRunning || elapsedSeconds > 0) && (
                <line
                  x1={activeLineStart.x}
                  y1={activeLineStart.y}
                  x2={state.ballX}
                  y2={state.ballY}
                  stroke={activeColor}
                  strokeWidth="16"
                  strokeLinecap="round"
                />
              )}

              {/* Corner markers */}
              {[V_BOTTOM, V_TOP_LEFT, V_TOP_RIGHT].map((pt, i) => (
                <circle
                  key={i}
                  cx={pt.x}
                  cy={pt.y}
                  r="5"
                  fill="#ffffff"
                  stroke="#b796cc"
                  strokeWidth="2.5"
                />
              ))}

              {/* Edge labels */}
              <g>
                <text
                  x="114"
                  y="202"
                  textAnchor="end"
                  fontSize="14"
                  fontWeight={state.phase === 'inhale' && !state.isCompleted ? '700' : '600'}
                  fill={state.phase === 'inhale' && !state.isCompleted ? PHASE_COLORS.inhale : '#5b5173'}
                >
                  {t.trainer.phasesShort.inhale}
                </text>
                <text
                  x="114"
                  y="222"
                  textAnchor="end"
                  fontSize="13"
                  fontWeight="600"
                  fill={state.phase === 'inhale' && !state.isCompleted ? PHASE_COLORS.inhale : '#847a9c'}
                >
                  {state.row.inhale} {t.trainer.secShort}
                </text>
              </g>

              <g>
                <text
                  x="220"
                  y="32"
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight={state.phase === 'hold' && !state.isCompleted ? '700' : '600'}
                  fill={state.phase === 'hold' && !state.isCompleted ? PHASE_COLORS.hold : '#5b5173'}
                >
                  {t.trainer.phasesShort.hold} · {state.row.hold} {t.trainer.secShort}
                </text>
              </g>

              <g>
                <text
                  x="326"
                  y="202"
                  textAnchor="start"
                  fontSize="14"
                  fontWeight={state.phase === 'exhale' && !state.isCompleted ? '700' : '600'}
                  fill={state.phase === 'exhale' && !state.isCompleted ? PHASE_COLORS.exhale : '#5b5173'}
                >
                  {t.trainer.phasesShort.exhale}
                </text>
                <text
                  x="326"
                  y="222"
                  textAnchor="start"
                  fontSize="13"
                  fontWeight="600"
                  fill={state.phase === 'exhale' && !state.isCompleted ? PHASE_COLORS.exhale : '#847a9c'}
                >
                  {state.row.exhale} {t.trainer.secShort}
                </text>
              </g>

              {/* Center info inside triangle */}
              <text
                x="220"
                y="130"
                textAnchor="middle"
                fontSize="15"
                fontWeight="700"
                fill={state.isCompleted ? '#3b9ab8' : activeColor}
              >
                {centerStatusLabel}
              </text>

              <text
                x="220"
                y="186"
                textAnchor="middle"
                fontSize="50"
                fontWeight="700"
                fill="#140627"
              >
                {state.isCompleted ? '✓' : state.phaseRemaining}
              </text>

              <text
                x="220"
                y="220"
                textAnchor="middle"
                fontSize="14"
                fontWeight="600"
                fill="#61567a"
              >
                {state.row.inhale} – {state.row.hold} – {state.row.exhale}
              </text>

              {/* Moving breathing ball */}
              <g>
                <circle
                  className={isRunning ? 'ball-halo' : ''}
                  cx={state.ballX}
                  cy={state.ballY}
                  r="25"
                  fill={activeColor}
                  opacity={isRunning ? 0.28 : 0.16}
                />
                <circle
                  cx={state.ballX}
                  cy={state.ballY}
                  r="15"
                  fill={activeColor}
                  stroke="#ffffff"
                  strokeWidth="3"
                />
                <circle
                  cx={state.ballX - 4.5}
                  cy={state.ballY - 4.5}
                  r="4"
                  fill="rgba(255,255,255,0.55)"
                />
              </g>
            </svg>
          </StyledFigure>

          <ProgressInfoBar>
            <ProgressMeta>
              <span>
                {t.trainer.lap} {state.rowIndex + 1} {t.trainer.of} {level.rows.length}
              </span>
              <span>
                {formatTime(elapsedSeconds)} / {formatTime(totalDuration)}
              </span>
            </ProgressMeta>
            <ProgressTrack>
              <ProgressFill $percent={progressPercent} />
            </ProgressTrack>
          </ProgressInfoBar>

          <ControlsRow>
            <SecondaryButton
              type="button"
              onClick={() => handleJumpToRow(state.rowIndex - 1)}
              disabled={state.rowIndex === 0 && elapsedSeconds === 0}
              title={t.trainer.prevRow}
              aria-label={t.trainer.prevRow}
            >
              ‹
            </SecondaryButton>

            <PrimaryButton
              type="button"
              $running={isRunning}
              onClick={handleToggleStart}
            >
              {startButtonLabel}
            </PrimaryButton>

            <SecondaryButton
              type="button"
              onClick={() => handleJumpToRow(state.rowIndex + 1)}
              disabled={state.rowIndex >= level.rows.length - 1}
              title={t.trainer.nextRow}
              aria-label={t.trainer.nextRow}
            >
              ›
            </SecondaryButton>

            <SecondaryButton
              type="button"
              onClick={handleReset}
              disabled={elapsedSeconds === 0 && !isRunning}
            >
              {t.trainer.reset}
            </SecondaryButton>

            <SecondaryButton
              type="button"
              $active={soundEnabled}
              onClick={() => setSoundEnabled((prev) => !prev)}
            >
              {soundEnabled ? `🔊 ${t.trainer.soundOn}` : `🔇 ${t.trainer.soundOff}`}
            </SecondaryButton>
          </ControlsRow>

          <SpaceHint>
            {t.trainer.spaceHint} ·{' '}
            <SafetyInlineLink as={Link} to="/description#safety">
              {t.trainer.safetyLink}
            </SafetyInlineLink>
          </SpaceHint>

          {state.isCompleted && (
            <CompletedBanner>
              <h3>{t.trainer.completedTitle}</h3>
              <p>{t.trainer.completedText}</p>
              <ControlsRow style={{ marginTop: 0 }}>
                <SecondaryButton type="button" onClick={handleToggleStart}>
                  {t.trainer.repeatLevel}
                </SecondaryButton>
                {levelIndex < BREATHING_LEVELS.length - 1 && (
                  <PrimaryButton
                    type="button"
                    onClick={() => handleSelectLevel(levelIndex + 1)}
                  >
                    {t.trainer.nextLevel} →
                  </PrimaryButton>
                )}
              </ControlsRow>
            </CompletedBanner>
          )}
        </StageCard>

        <TableCard>
          <TableHeader>
            <h2>
              {t.trainer.tableTitle} ({t.trainer.levelLabel} {level.id})
            </h2>
            <p>{t.trainer.tableHint}</p>
          </TableHeader>

          <TableScroll ref={tableScrollRef}>
            <ScheduleTable>
              <thead>
                <tr>
                  <th>{t.trainer.columns.step}</th>
                  <th>{t.trainer.columns.inhale}</th>
                  <th>{t.trainer.columns.hold}</th>
                  <th>{t.trainer.columns.exhale}</th>
                </tr>
              </thead>
              <tbody>
                {level.rows.map((row, idx) => {
                  const isActive = !state.isCompleted && idx === state.rowIndex;
                  const isDone = state.isCompleted || idx < state.rowIndex;

                  return (
                    <ScheduleRow
                      key={idx}
                      ref={isActive ? activeRowRef : null}
                      $active={isActive}
                      $done={isDone}
                      $highlighted={row.highlighted}
                      onClick={() => handleJumpToRow(idx)}
                    >
                      <td>{isDone ? '✓' : idx + 1}</td>
                      <td>{row.inhale}</td>
                      <td>{row.hold}</td>
                      <td>{row.exhale}</td>
                    </ScheduleRow>
                  );
                })}
              </tbody>
            </ScheduleTable>
          </TableScroll>
        </TableCard>
      </TrainerGrid>

      <SafetyModal
        isOpen={showSafetyModal}
        onConfirm={handleConfirmSafety}
        onClose={() => setShowSafetyModal(false)}
      />
    </TrainerSection>
  );
};

export default Figure;
