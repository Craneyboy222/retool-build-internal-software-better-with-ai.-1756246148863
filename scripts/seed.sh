#!/bin/bash

# Database seeding script for the enterprise application

set -e

# Ensure the environment is set
if [ -z "$DATABASE_URL" ]; then
  echo "DATABASE_URL environment variable not set"
  exit 1
fi

# Seed the database using a tool like knex or sequelize
npx sequelize-cli db:seed:all

echo "Database seeding completed successfully."