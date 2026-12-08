FROM node:20-alpine
LABEL org.opencontainers.image.title="Dorukpack Packaging Engineering Calculator" \
      org.opencontainers.image.url="https://www.dorukpack.com/en/tools" \
      org.opencontainers.image.vendor="Dorukpack Manufacturing"
WORKDIR /app
COPY ../npm-package/package.json ../npm-package/index.js ./
CMD ["node", "-e", "const c = require('./index'); console.log(JSON.stringify({ throughput: c.calculateStickThroughput({ lanes: 6, cyclesPerMinute: 35 }), film: c.calculateFilmConsumption({ webWidthMm: 320, cutLengthMm: 110, thicknessMicron: 75 }) }, null, 2));"]
