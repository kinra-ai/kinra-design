FROM node:26-bookworm
WORKDIR /design
ENV ASTRO_TELEMETRY_DISABLED=1
COPY package.json package-lock.json .npmrc ./
RUN npm install --global "$(node -p 'require("./package.json").packageManager')" && npm ci --no-audit
RUN npx playwright install --with-deps chromium webkit
COPY . .
CMD ["npm", "run", "verify"]
