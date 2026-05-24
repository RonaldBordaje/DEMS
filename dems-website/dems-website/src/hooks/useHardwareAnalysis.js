import { useState, useCallback } from 'react';
import { estimatePowerConsumption, generateRecommendations } from '../utils/hardwareEstimator.js';
import { calculateMerallcoCost, generateHourlyProfile, generateMonthlyProjection } from '../utils/meralcoCalculator.js';

const DEFAULT_CONFIG = {
  cpu: 'Intel Core i5-8250U',
  gpu: 'Intel UHD Graphics (integrated)',
  ramType: 'DDR4',
  ramSticks: 2,
  storage: 'SATA SSD',
  monitor: 'Laptop Display',
  psu: '80 Plus Gold',
  deviceType: 'laptop',
  hoursPerDay: 8,
  electricityRate: 14.3496,
};

export function useHardwareAnalysis() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const runAnalysis = useCallback(async (customConfig = null) => {
    const analysisConfig = customConfig || config;
    setIsAnalyzing(true);
    setError(null);

    try {
      // Simulate scan delay for UX effect
      await new Promise(res => setTimeout(res, 1200));

      // Core power estimation
      const powerData = estimatePowerConsumption(analysisConfig);

      // Meralco cost calculations
      const idleCost = calculateMerallcoCost(powerData.idle, analysisConfig.hoursPerDay, analysisConfig.electricityRate);
      const avgCost = calculateMerallcoCost(powerData.average, analysisConfig.hoursPerDay, analysisConfig.electricityRate);
      const peakCost = calculateMerallcoCost(powerData.peak, analysisConfig.hoursPerDay, analysisConfig.electricityRate);

      // Chart data
      const hourlyProfile = generateHourlyProfile(powerData.idle, powerData.average, powerData.peak, analysisConfig.electricityRate);
      const monthlyProjection = generateMonthlyProjection(avgCost.monthly.kwh, analysisConfig.electricityRate);

      // Recommendations
      const recommendations = generateRecommendations(analysisConfig, powerData);

      // Try Vercel serverless function for enhanced analysis
      let serverEnhancement = null;
      try {
        const resp = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            config: analysisConfig,
            power: { idle: powerData.idle, average: powerData.average, peak: powerData.peak },
          }),
        });
        if (resp.ok) {
          serverEnhancement = await resp.json();
        }
      } catch {
        // Serverless not available in dev or cold start — use client-only result
      }

      setResult({
        config: analysisConfig,
        power: powerData,
        costs: { idle: idleCost, average: avgCost, peak: peakCost },
        charts: { hourly: hourlyProfile, monthly: monthlyProjection },
        recommendations,
        serverEnhancement,
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      setError(err.message || 'Analysis failed. Please check your configuration.');
    } finally {
      setIsAnalyzing(false);
    }
  }, [config]);

  const updateConfig = useCallback((updates) => {
    setConfig(prev => ({ ...prev, ...updates }));
  }, []);

  const resetAnalysis = useCallback(() => {
    setResult(null);
    setError(null);
    setConfig(DEFAULT_CONFIG);
  }, []);

  return {
    config,
    result,
    isAnalyzing,
    error,
    runAnalysis,
    updateConfig,
    resetAnalysis,
    setConfig,
  };
}
