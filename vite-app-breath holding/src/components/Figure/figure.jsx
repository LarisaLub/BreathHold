import React from 'react';
import { motion } from 'framer-motion';
import { StyledFigure } from './StyledFigure';

const Figure = ({ src, alt, caption }) => {


  const trianglePath = [
    { x: 179, y: 33 },  // Нижня точка (з урахуванням ротації)
    { x: 293, y: 293 },   // Права верхня точка
    { x: 11, y: 293 },    // Ліва верхня точка
    { x: 179, y: 33 },  // Повернення до нижньої точки
  ];


  const circleVariants = {
    animate: {
      x: trianglePath.map(point => point.x),
      y: trianglePath.map(point => point.y),
      transition: {
        duration: 6,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      },
    },
  };

  return (
    <StyledFigure>
      <svg width="358" height="317" viewBox="0 0 358 317" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M166.01 17.5C171.783 7.50001 186.217 7.5 191.99 17.5L346.143 284.5C351.916 294.5 344.7 307 333.153 307H24.8475C13.3005 307 6.08359 294.5 11.8571 284.5L166.01 17.5Z"
          stroke="#DFBFE4"
          stroke-width="19"
        />
        <motion.circle
          cx="24"
          cy="24"
          r="24"
          fill="#FF0000"
          variants={circleVariants}
          animate="animate"
          initial={{ x: 179, y: 293 }}
        />
      </svg>
    </StyledFigure>
  );
};

export default Figure;


