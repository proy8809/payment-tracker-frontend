FROM node:20-alpine

WORKDIR /var/www

RUN chown -R node:node /var/www

COPY --chown=node:node package*.json ./
COPY --chown=node:node . .

ENTRYPOINT ["/bin/sh", "-c", "cd /var/www && npm ci --loglevel verbose && npm run dev"]
