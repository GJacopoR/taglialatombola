import { motion } from "framer-motion";

const animationsBack = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 100 },
};

const animationsForward = {
  initial: { opacity: 0, x: -100 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -100 },
};

interface TransitionProps {
  children: JSX.Element;
  isDirectionBack?: boolean;
}

const PageTransition = ({ children, isDirectionBack }: TransitionProps) => {
  return (
    <motion.div
      variants={isDirectionBack ? animationsBack : animationsForward}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{
        duration: 0.2,
        delay: window.location.pathname.includes("player") ? 0.3 : 0,
      }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
