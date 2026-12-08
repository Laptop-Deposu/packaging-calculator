const FILM_DENSITIES_G_CM3 = {
  BOPP: 0.91,
  PET_PE: 1.15,
  ALU_PE: 1.38,
  PAPER_PE: 1.05,
};

function calculateStickThroughput({ lanes, cyclesPerMinute, shiftHours = 8, oeePercent = 90, targetGrams = 5 }) {
  const nominalPacksPerMinute = lanes * cyclesPerMinute;
  const effectivePacksPerHour = Math.round(nominalPacksPerMinute * 60 * (oeePercent / 100));
  const packsPerShift = Math.round(effectivePacksPerHour * shiftHours);
  const dailyOutputKg = Number(((packsPerShift * targetGrams) / 1000).toFixed(2));
  return { nominalPacksPerMinute, effectivePacksPerHour, packsPerShift, dailyOutputKg };
}

function calculateFilmConsumption({ webWidthMm, cutLengthMm, thicknessMicron, material = 'PET_PE', cyclesPerMinute = 35, oeePercent = 90 }) {
  const density = FILM_DENSITIES_G_CM3[material] || 1.15;
  const gsm = Number((thicknessMicron * density).toFixed(2));
  const metersPerHour = Number(((cutLengthMm / 1000) * cyclesPerMinute * 60 * (oeePercent / 100)).toFixed(1));
  const kgPerHour = Number((((metersPerHour * (webWidthMm / 1000)) * gsm) / 1000).toFixed(2));
  return { gsm, metersPerHour, kgPerHour, kgPer8hShift: Number((kgPerHour * 8).toFixed(2)) };
}

module.exports = { FILM_DENSITIES_G_CM3, calculateStickThroughput, calculateFilmConsumption };
