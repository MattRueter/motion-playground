import { motion } from "motion/react";

const FlippingElement = () => {
  const baseAnimation = {
    scaleX: [1, 0, 1.5, 1],
  };
  const baseTransition = {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut",
  }
  return(
    <motion.div
      animate={baseAnimation}
      transition={baseTransition}
    > 
      <div className="w-20 h-20 bg-red-400"></div>
    </motion.div>
  )
};

export default FlippingElement;