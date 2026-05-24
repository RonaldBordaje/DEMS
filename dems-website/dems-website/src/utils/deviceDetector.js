/**
 * Device capability detector
 * Reads browser APIs to estimate hardware tier and adjust UI accordingly
 */

export function detectDeviceCapabilities() {
  const capabilities = {
    cores: navigator.hardwareConcurrency || 2,
    memory: navigator.deviceMemory || null, // GB, Chrome/Edge only
    connection: getConnectionType(),
    platform: getPlatform(),
    gpu: getGPUHint(),
    isMobile: /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    isLowEnd: false,
    animationTier: 'full',
  };

  // Determine if this is a low-end device
  const memoryLow = capabilities.memory !== null && capabilities.memory <= 4;
  const coresLow = capabilities.cores <= 2;
  const connectionSlow = ['slow-2g', '2g', '3g'].includes(capabilities.connection);

  capabilities.isLowEnd = memoryLow || coresLow || connectionSlow || capabilities.prefersReducedMotion;

  // Animation tier: full, reduced, minimal
  if (capabilities.prefersReducedMotion) {
    capabilities.animationTier = 'minimal';
  } else if (capabilities.isLowEnd) {
    capabilities.animationTier = 'reduced';
  } else {
    capabilities.animationTier = 'full';
  }

  return capabilities;
}

function getConnectionType() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  return conn ? (conn.effectiveType || conn.type || 'unknown') : 'unknown';
}

function getPlatform() {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('win')) return 'windows';
  if (ua.includes('mac')) return 'macos';
  if (ua.includes('linux')) return 'linux';
  if (ua.includes('android')) return 'android';
  if (ua.includes('iphone') || ua.includes('ipad')) return 'ios';
  return 'unknown';
}

function getGPUHint() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return null;
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (!debugInfo) return null;
    return gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || null;
  } catch {
    return null;
  }
}

/**
 * Map detected browser info to DEMS hardware estimates
 * This provides a starting point for the hardware scan
 */
export function getInitialHardwareHints(capabilities) {
  const hints = {
    deviceType: capabilities.isMobile ? 'laptop' : 'desktop',
    cpuCores: capabilities.cores,
    estimatedMemoryGB: capabilities.memory,
    gpuHint: capabilities.gpu,
    platform: capabilities.platform,
  };

  // Estimate CPU tier based on core count
  if (capabilities.cores >= 16) hints.cpuTier = 'high';
  else if (capabilities.cores >= 8) hints.cpuTier = 'mid';
  else if (capabilities.cores >= 4) hints.cpuTier = 'low-mid';
  else hints.cpuTier = 'low';

  // Estimate RAM tier
  if (capabilities.memory) {
    if (capabilities.memory >= 32) hints.memoryTier = 'high';
    else if (capabilities.memory >= 16) hints.memoryTier = 'mid';
    else if (capabilities.memory >= 8) hints.memoryTier = 'low-mid';
    else hints.memoryTier = 'low';
  }

  return hints;
}
