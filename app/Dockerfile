FROM node:18-alpine

WORKDIR /usr/src/app

RUN apk add --no-cache wget

COPY package*.json ./

RUN npm install --only=production

COPY . .

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 && \
    chown -R nodejs:nodejs /usr/src/app

USER nodejs

EXPOSE 3000

CMD [ "npm", "start" ]
