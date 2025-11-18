FROM node:22
WORKDIR /app
COPY package*.json ./
RUN npm install -g npm@latest
RUN npm install --legacy-peer-deps


COPY . .
RUN make build
CMD ["tail", "-f", "/dev/null"]
# EXPOSE 8000
# RUN chmod +x /app/start_frontend.sh

# CMD ["/bin/bash", "/app/start_frontend.sh"]




