#!/bin/bash

# Build script for the enterprise application

set -e

# Compile TypeScript code
npm run build

# Build Docker images
docker-compose build

echo "Build completed successfully."