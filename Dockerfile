# ===== Builder =====
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm  install --force

COPY . .

RUN npm run build

# ===== Runner =====
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

RUN printf 'server {\n\
    listen 80;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    location / {\n\
        try_files $uri $uri/index.html =404;\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]