import React from "react";
import { motion } from "framer-motion";

// Ekranga kirganda silliq paydo bo‘lish
const Reveal = ({ children, delay = 0, y = 30, className = "", ...rest }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    {...rest}
  >
    {children}
  </motion.div>
);

export default Reveal;
