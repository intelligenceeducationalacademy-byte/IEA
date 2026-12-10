// framer-motion's animation engine, loaded after the first paint. Components use the small "m"
// version; wrap animated areas in <MotionArea>. It sits only around the navbar and the home page,
// never around a page that is still loading, so it cannot disturb React re-using the pre-rendered HTML.
import { domAnimation } from 'framer-motion';

export default domAnimation;
