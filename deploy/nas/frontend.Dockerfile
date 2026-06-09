FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4321

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Force fresh copy of dist by adding a build arg
ARG BUILD_ID=1
COPY dist ./dist

EXPOSE 4321

CMD ["node", "dist/server/entry.mjs"]