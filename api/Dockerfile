FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
COPY tsconfig.json ./
RUN npm install
COPY src ./src
COPY sql ./sql
RUN npm run build
EXPOSE 3000
CMD ["npm","run","start"]
