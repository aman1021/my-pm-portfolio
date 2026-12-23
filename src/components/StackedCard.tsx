
import {
  type RefObject,
  type ReactNode,
} from 'react';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

interface StackedCardProps {
  index: number;
  cardRef: RefObject<HTMLDivElement>;
  nextCardRef?: RefObject<HTMLDivElement>;
  children: ReactNode;
  className?: string;
}

const STACK_TOP = 106;
const STACK_STEP = 14;

export default function StackedCard({
  index,
  cardRef,
  nextCardRef,
  children,
  className = '',
}: StackedCardProps) {
  const reduceMotion = useReducedMotion();

  const targetRef = nextCardRef ?? cardRef;

  const nextCardTop =
    STACK_TOP + (index + 1) * STACK_STEP;

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: [
      'start end',
      `start ${nextCardTop}px`,
    ],
  });

  const shouldAnimate = Boolean(nextCardRef) && !reduceMotion;

  const scale = useTransform(
    scrollYProgress,
    [0, 0.85, 1],
    [1, shouldAnimate ? 0.96 : 1, shouldAnimate ? 0.94 : 1]
  );

  const brightness = useTransform(
    scrollYProgress,
    [0, 0.85, 1],
    [1, shouldAnimate ? 0.72 : 1, shouldAnimate ? 0.55 : 1]
  );

  const filter = useTransform(
    brightness,
    (value) => `brightness(${value})`
  );

  return (
    <div
      ref={cardRef}
      className={`stacked-card-shell ${className}`}
      style={{
        top: `${STACK_TOP + index * STACK_STEP}px`,
        zIndex: 20 + index,
      }}
    >
      <motion.div
        className="stacked-card-inner"
        style={{
          scale,
          filter,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
