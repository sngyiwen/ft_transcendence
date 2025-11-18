FROM node:22

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
RUN npx hardhat compile

# Expose Ganache RPC port
EXPOSE 8545

CMD ["/app/start_ganache.sh"]
