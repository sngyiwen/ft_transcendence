FROM node:22
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
COPY  --from=abi /UserWins.json  /app/UserWins.json
RUN npm run build 
# Expose Ganache RPC port
EXPOSE 7774

CMD ["/app/start_blockchain_api.sh"]
