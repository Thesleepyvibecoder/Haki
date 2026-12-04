import { motion, useReducedMotion } from "framer-motion";

/** Fades content up once as it enters the viewport. Off under reduced motion. */
const Reveal = ({ as = "div", delay = 0, y = 24, children, ...rest }) => {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) return <Tag {...rest}>{children}</Tag>;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
