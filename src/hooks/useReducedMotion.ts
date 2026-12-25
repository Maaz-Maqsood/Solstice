import { AccessibilityInfo } from 'react-native';
import { useEffect, useState } from 'react';

export default function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    let active = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReducedMotion);
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (active) setReducedMotion(enabled);
      })
      .catch((error: unknown) => {
        if (active) {
          console.warn('Could not read the reduced-motion preference; keeping weather animations disabled.', error);
          setReducedMotion(true);
        }
      });

    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  return reducedMotion;
}
