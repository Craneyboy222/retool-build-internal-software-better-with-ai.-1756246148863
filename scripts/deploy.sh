#!/bin/bash

# Deployment script for the enterprise application

set -e

# Build Docker images
docker-compose build

# Apply Kubernetes configurations
kubectl apply -f k8s/

# Update Kubernetes deployments
kubectl rollout restart deployment/backend-deployment
kubectl rollout restart deployment/frontend-deployment

# Deploy with Helm (if applicable)
# helm upgrade --install myapp ./helm-chart

# Notify success
echo "Deployment completed successfully."