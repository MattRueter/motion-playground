import { motion } from "motion/react";

const SlidingElement = () => {
  const baseAnimation = {
    x: [0,  0,   50,  50,  0],
    y: [0, -50, -50, 0, 0],
    scale: [0.8, 1, 1.3, 1, 0.8]
  };
  const baseTransition = {
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut",
    times:[0, 0.25, 0.5, 0.75, 1],
  }
  return(
    <motion.div
      animate={baseAnimation}
      transition={baseTransition}
    > 
      <div className="w-20 h-20 bg-pink-400"></div>
    </motion.div>
  )
};

export default SlidingElement;