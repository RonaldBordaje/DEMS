import { CPU_DATABASE, GPU_DATABASE, RAM_POWER, STORAGE_POWER, MONITOR_POWER, PSU_EFFICIENCY } from '../data/hardwareProfiles.js';

/**
 * Estimate total system power consumption based on hardware configuration
 * Returns idle, average, and peak wattage
 */
export function estimatePowerConsumption(config) {
  const {
    cpu,
    gpu,
    ramType = 'DDR4',
    ramSticks = 2,
    storage = 'SATA SSD',
    monitor = '24" 1080p',
    psu = '80 Plus Gold',
    deviceType = 'desktop',
  } = config;

  // CPU power draw
  const cpuData = CPU_DATABASE[cpu];
  const cpuTdp = cpuData?.tdp || 65;
  const cpuIdle = Math.round(cpuTdp * 0.15);
  const cpuAvg = Math.round(cpuTdp * 0.55);
  const cpuPeak = cpuTdp;

  // GPU power draw
  const gpuData = GPU_DATABASE[gpu];
  const gpuTdp = gpuData?.tdp || 0;
  const gpuIdle = gpuTdp > 0 ? Math.round(gpuTdp * 0.08) : 0;
  const gpuAvg = Math.round(gpuTdp * 0.60);
  const gpuPeak = gpuTdp;

  // RAM power draw
  const ramProfile = RAM_POWER[ramType] || RAM_POWER['DDR4'];
  const ramWatts = ramProfile.perStick * ramSticks;

  // Storage power draw
  const storageProfile = STORAGE_POWER[storage] || STORAGE_POWER['SATA SSD'];
  const storageWatts = storageProfile.watts;

  // Monitor power draw
  const monitorProfile = MONITOR_POWER[monitor] || MONITOR_POWER['24" 1080p'];
  const monitorWatts = monitorProfile.watts;

  // Motherboard + misc (chipset, fans, USB, etc.)
  const miscWatts = deviceType === 'laptop' ? 5 : 25;

  // PSU efficiency factor (desktop only, laptops use adapter)
  const psuProfile = PSU_EFFICIENCY[psu] || PSU_EFFICIENCY['80 Plus Gold'];
  const psuFactor = deviceType === 'desktop' ? psuProfile.factor : 0.9;

  // Calculate totals before PSU overhead
  const baseIdle = cpuIdle + gpuIdle + ramWatts + storageWatts + monitorWatts + miscWatts;
  const baseAvg = cpuAvg + gpuAvg + ramWatts + storageWatts + monitorWatts + miscWatts;
  const basePeak = cpuPeak + gpuPeak + ramWatts + storageWatts + monitorWatts + miscWatts;

  // Apply PSU efficiency (real draw from wall = component draw / efficiency)
  const idleWatts = Math.round(baseIdle / psuFactor);
  const avgWatts = Math.round(baseAvg / psuFactor);
  const peakWatts = Math.round(basePeak / psuFactor);

  // Performance-per-watt score (higher = better efficiency)
  const perfScore = cpuData ? getPerformanceScore(cpuData) : 50;
  const efficiencyRating = Math.round((perfScore / avgWatts) * 100);
  const efficiencyLabel = getEfficiencyLabel(efficiencyRating, cpuData?.era || 2018);

  return {
    idle: idleWatts,
    average: avgWatts,
    peak: peakWatts,
    breakdown: {
      cpu: { idle: cpuIdle, avg: cpuAvg, peak: cpuPeak, tdp: cpuTdp },
      gpu: { idle: gpuIdle, avg: gpuAvg, peak: gpuPeak, tdp: gpuTdp },
      ram: { watts: ramWatts, type: ramType, sticks: ramSticks },
      storage: { watts: storageWatts, type: storage },
      monitor: { watts: monitorWatts, type: monitor },
      misc: { watts: miscWatts },
      psu: { efficiency: psuProfile.factor, label: psuProfile.label },
    },
    efficiency: {
      rating: efficiencyRating,
      label: efficiencyLabel,
      perfScore,
    },
    cpuInfo: cpuData,
    gpuInfo: gpuData,
  };
}

/**
 * Get relative performance score for a CPU (0-100 scale)
 */
function getPerformanceScore(cpuData) {
  const eraScore = Math.min(100, ((cpuData.era - 2010) / 14) * 60);
  const tierBonus = { low: 0, mid: 20, high: 40, integrated: -10 };
  return Math.min(100, eraScore + (tierBonus[cpuData.tier] || 0));
}

/**
 * Get human-readable efficiency label
 */
function getEfficiencyLabel(rating, era) {
  if (era < 2013) return { label: 'Legacy System', color: '#888888', grade: 'F' };
  if (rating < 1) return { label: 'Power Hungry', color: '#FF4444', grade: 'D' };
  if (rating < 2) return { label: 'Below Average', color: '#FF8844', grade: 'C' };
  if (rating < 3) return { label: 'Average', color: '#FFCC44', grade: 'B' };
  if (rating < 5) return { label: 'Efficient', color: '#44FF88', grade: 'A' };
  return { label: 'Highly Efficient', color: '#00FFCC', grade: 'S' };
}

/**
 * Compare two hardware configurations
 */
export function compareConfigurations(configA, configB) {
  const resultA = estimatePowerConsumption(configA);
  const resultB = estimatePowerConsumption(configB);

  const savings = {
    idleWatts: resultA.idle - resultB.idle,
    avgWatts: resultA.average - resultB.average,
    peakWatts: resultA.peak - resultB.peak,
  };

  return { configA: resultA, configB: resultB, savings };
}

/**
 * Generate energy saving recommendations
 */
export function generateRecommendations(config, powerData) {
  const recs = [];
  const { storage, ramType, gpu, cpu } = config;
  const cpuData = CPU_DATABASE[cpu];

  if (storage === 'HDD') {
    recs.push({
      priority: 'high',
      icon: '💾',
      title: 'Upgrade to SSD',
      description: 'Replacing your HDD with a SATA SSD can save 5W and improve performance dramatically.',
      savingsWatts: 5,
    });
  }

  if (cpuData && cpuData.era < 2016) {
    recs.push({
      priority: 'high',
      icon: '⚡',
      title: 'Aging CPU Detected',
      description: `Your ${cpu} (${cpuData.era}) uses significantly more power than modern equivalents with similar performance.`,
      savingsWatts: null,
    });
  }

  if (powerData.average > 300) {
    recs.push({
      priority: 'medium',
      icon: '🔌',
      title: 'Enable Power Plan Optimization',
      description: 'Switch to Balanced power plan. High-performance mode keeps components at full draw even idle.',
      savingsWatts: Math.round(powerData.average * 0.12),
    });
  }

  if (config.monitor === '32" 4K' || config.monitor === '27" 1440p') {
    recs.push({
      priority: 'low',
      icon: '🖥️',
      title: 'Enable Monitor Sleep',
      description: 'Set monitor to sleep after 5 minutes of inactivity. Large displays draw 40–60W.',
      savingsWatts: 20,
    });
  }

  if (ramType === 'DDR5' && config.ramSticks >= 4) {
    recs.push({
      priority: 'low',
      icon: '🧠',
      title: 'DDR5 Power Note',
      description: 'DDR5 draws slightly more power than DDR4 but offers better bandwidth. Enable XMP/EXPO only if needed.',
      savingsWatts: 4,
    });
  }

  recs.push({
    priority: 'low',
    icon: '🌙',
    title: 'Schedule Off-Peak Usage',
    description: 'Running heavy tasks between 10PM–6AM avoids Meralco peak billing hours.',
    savingsWatts: null,
  });

  return recs;
}
