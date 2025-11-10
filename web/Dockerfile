# build dev (source maps, sin optimizar)
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# build Angular app (default configuration)
RUN npm run build

# servir estático
FROM nginx:alpine
COPY --from=build /app/dist/web/browser /usr/share/nginx/html
EXPOSE 80
