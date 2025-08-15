import { motion } from "motion/react";

const PulsingElement = () => {
  const baseAnimate = {
    y:    [0,-20, 0, -20, 0],
    scale:[0.8, 1.2, 0.8, 1.2, 0.8],
  };
  const baseTransition = {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut",
    times: [0, 0.25, 0.50, 0.75, 1]
  }
  return(
    <motion.div
      animate={baseAnimate}
      transition={{ ...baseTransition}}
    >
      <div className="w-20 h-20 bg-slate-400"></div>
    </motion.div>
  )
};

export default PulsingElement;


//different shapes
const Heart = () => {
  return(
   <div class="relative w-20 h-20 ">
    <div class="absolute w-22 h-20 bg-red-500 rounded-full top-5 left-10"></div>
    <div class="absolute w-22 h-20 bg-red-500 rounded-full top-5 right-1"></div>
    <div class="absolute w-19 h-20 bg-red-500 rotate-45 rounded-md -bottom-3 left-1 origin-bottom-left"></div>
  </div>
  )
}