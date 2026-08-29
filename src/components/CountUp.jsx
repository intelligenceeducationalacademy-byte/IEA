import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

const CountUp = ({ end, duration = 2 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const endString = String(end);
  const numericEnd = parseFloat(endString.replace(/[^0-9.]/g, '')) || 0;
  const suffix = endString.replace(/[0-9.]/g, '');
  
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, numericEnd, {
        duration,
        ease: "easeOut",
        onUpdate(v) {
          setValue(Math.floor(v));
        },
      });
      return () => controls.stop();
    }
  }, [isInView, numericEnd, duration]);

  return <span ref={ref}>{value}{suffix}</span>;
};

export default CountUp;
