FROM node:24-alpine AS build-stage
WORKDIR /tmp
COPY package*.json ./
RUN npm install
WORKDIR /app
RUN cp -a /tmp/node_modules /app
COPY . .
ARG APP_ENV=uat
ENV APP_ENV=$APP_ENV
RUN npm run build

FROM node:24-alpine AS production-stage
WORKDIR /app
COPY --from=build-stage /app/.output ./.output
RUN npm install dotenv
EXPOSE 80
ENV PORT=80
ENV HOST=0.0.0.0
CMD ["node", "-r", "dotenv/config", ".output/server/index.mjs"]