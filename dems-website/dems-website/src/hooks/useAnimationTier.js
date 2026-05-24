import { useState, useEffect } from 'react';
import { detectDeviceCapabilities } from '../utils/deviceDetector.js';

/**
 * Hook that returns the animation tier based on device capability.
 * 'full' | 'reduced' | 'minimal'
 */
export function useAnimationTier() {
  const [tier, setTier] = useState('full');
  const [capabilities, setCapabilities] = useState(null);

  useEffect(() => {
    const caps = detectDeviceCapabilities();
    setCapabilities(caps);
    setTier(caps.animationTier);
  }, []);

  return { tier, capabilities };
}
