// Maps a value from one range to another
const mapRange = (value, inMin, inMax, outMin, outMax) => {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
};

// Normalizes P/L percent to animation variants
export const getFishBehavior = (changePercent) => {
  // Clamp for color and speed (let's say -20% to +20% for max/min colors/speeds)
  const clampedForColor = Math.max(-20, Math.min(20, changePercent || 0));
  const isPositive = clampedForColor >= 0;
  
  // Speed indicator (much slower now)
  // +20% -> 30s, 0% -> 60s, -20% -> 90s (time to cross screen)
  const speedDuration = isPositive 
    ? mapRange(clampedForColor, 0, 20, 60, 30)
    : mapRange(clampedForColor, -20, 0, 90, 60);
  
  // Color representation
  let color;
  if (clampedForColor > 10) color = '#10b981'; // vivid green
  else if (clampedForColor > 0) color = '#34d399'; // light green
  else if (clampedForColor === 0) color = '#94a3b8'; // gray
  else if (clampedForColor > -10) color = '#f87171'; // red
  else color = '#991b1b'; // dark red
  
  // Scale representing magnitude of profit/loss (bigger magnitude = bigger fish)
  // Clamped up to 50% for massive size
  const scaleMagnitude = Math.abs(changePercent || 0);
  const clampedScale = Math.min(50, scaleMagnitude);
  const scale = mapRange(clampedScale, 0, 50, 1.0, 3.5); // 0% = 1x, 50% = 3.5x
  
  return {
    speedDuration,
    color,
    scale
  };
};

export const getPlantBehavior = (changePercent) => {
  const percentage = changePercent || 0;
  const clamped = Math.max(-10, Math.min(10, percentage));
  
  let stage = 'seed';
  if (percentage >= 300) stage = 'tree';
  else if (percentage > 5) stage = 'bloom';
  else if (percentage > 0) stage = 'sprout';
  else if (percentage > -5) stage = 'wither';
  else stage = 'dead';
  
  let color = '#78716c';
  if (stage === 'tree') color = '#22c55e';
  else if (stage === 'bloom') color = '#10b981';
  else if (stage === 'sprout') color = '#34d399';
  else if (stage === 'wither') color = '#b45309';

  return {
    stage,
    scale: stage === 'tree' ? 1.5 : mapRange(clamped, -10, 10, 0.8, 1.2),
    color
  };
};
