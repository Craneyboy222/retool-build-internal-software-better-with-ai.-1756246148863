#!/bin/bash

# Setup script for the enterprise application

set -e

# Update package lists and install dependencies
sudo apt-get update
sudo apt-get install -y nodejs npm docker.io docker-compose postgresql-client

# Install nvm for Node.js version management
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh | bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \ . "$NVM_DIR/nvm.sh"

# Install the required Node.js version
nvm install 16
nvm use 16

# Install project dependencies
npm install

# Install globally needed npm packages
global_packages=("typescript" "ts-node" "nodemon")
for package in "${global_packages[@]}"; do
  npm install -g $package
  echo "Installed $package"
done

# Pull the latest Docker images
docker pull postgres

echo "Setup completed successfully."