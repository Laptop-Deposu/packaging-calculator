# @dorukpack/packaging-calculator

Open-source engineering library for calculating **Stick Pack**, **4-Side Seal Sachet**, and **VFFS (Vertical Form Fill Seal)** line throughput (OEE) and laminate film consumption (BOPP, PET/PE, Alu-PE, Kraft/PE).

- Live Web Calculator: https://www.dorukpack.com/en/tools
- EN ISO 12100 & CE Technical Dataset: https://www.dorukpack.com/en/technical-reference

## Usage
```js
const { calculateStickThroughput, calculateFilmConsumption } = require('@dorukpack/packaging-calculator');

console.log(calculateStickThroughput({ lanes: 6, cyclesPerMinute: 35, shiftHours: 8, oeePercent: 90, targetGrams: 5 }));
console.log(calculateFilmConsumption({ webWidthMm: 320, cutLengthMm: 110, thicknessMicron: 75, material: 'PET_PE' }));
```
