import React from 'react';
import { LazyMotion } from 'framer-motion';

const loadFeatures = () => import('../motion-features').then((mod) => mod.default);

// Animated areas use framer-motion's small "m" components; the animation engine arrives separately.
export default function MotionArea({ children }) {
  return <LazyMotion features={loadFeatures}>{children}</LazyMotion>;
}
