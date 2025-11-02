# Stage 1: Build the Angular application
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install --legacy-peer-deps

COPY . .

RUN npm run build -- --configuration production

# Stage 2: Serve the app using NGINX
FROM nginx:1.27-alpine AS runner

ENV PORT=80

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist/techpath/browser /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
