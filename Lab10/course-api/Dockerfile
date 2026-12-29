FROM node:26.13.0-alpine

WORKDIR /usr/src/app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY . .
USER node

EXPOSE 5000
CMD ["npm", "start"]