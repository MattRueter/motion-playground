import { motion } from "motion/react";

const RotatingElement = () => {
  const baseAnimation = {
    x: [0, 50, 50, 0,  0],
    y: [0, 0, -50, -50, 0],
    rotate:[0, 90, 180, 275, 360]
  };
  const baseTransition = {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut",
    times:[0, 0.25, 0.5, 0.75, 1]
  }
  return(
    <motion.div
      animate={baseAnimation}
      transition={baseTransition}
    > 
      <div className="w-20 h-20 bg-purple-400"></div>
    </motion.div>
  )
};

export default RotatingElement;