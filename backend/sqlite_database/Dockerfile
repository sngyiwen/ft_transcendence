FROM node:22
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

RUN npm run build 
# Expose Ganache RPC port
EXPOSE 3002

CMD ["/app/start_sqlite_api.sh"]
