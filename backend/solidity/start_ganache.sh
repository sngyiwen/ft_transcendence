#!/bin/bash

# Step 1: Start ganache with persistence and fixed mnemonic
echo "Starting Ganache with persistence and fixed mnemonic..."
# cd solidity || exit
exec npx ganache --db ./ganache-data --mnemonic "run brown pause spatial balcony caught devote kite bread snow magnet notice" --host 0.0.0.0

# GANACHE_PID=$!
# echo "Ganache started with PID $GANACHE_PID"

# Trap SIGINT to kill background processes when you exit script
# trap "echo 'Stopping Ganache and API server...'; kill $GANACHE_PID $API_PID; exit" INT

# Wait for background processes
# wait $GANACHE_PID $API_PID
