FROM node:18.15.0-alpine as build
WORKDIR /app
ENV PATH /app/node_modules/.bin:$PATH
COPY package.json /app/package.json
RUN yarn config set unsafe-perm true
RUN yarn install --silent
COPY . /app
RUN yarn run build

# production environment
FROM nginx:1.23.4-alpine
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist /usr/share/nginx/html
COPY server.crt /etc/ssl/certs/server.crt
COPY server.key /etc/ssl/private/server.key
RUN chmod 600 /etc/ssl/private/server.key
CMD ["nginx", "-g", "daemon off;"]
