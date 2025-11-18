FROM node:22
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps

COPY . .
RUN npm run build 
# Expose Ganache RPC port
EXPOSE 3003

CMD ["/app/start_oauth_api.sh"]
