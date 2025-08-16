# Infilect Senior DevOps Engineer Assignment: Monitoring Dashboard Platform

## System Architecture Diagram
![Architecture Diagram](./architecture-diagram.png)  
*(To be created using draw.io: Frontend -> Polls -> Backend -> Returns Metrics)*

## Tech Stack Choices + Reasoning
- **Backend:** Python/Flask - Lightweight and ideal for a simple mock API.
- **Frontend:** React/Chart.js - Provides a responsive UI with real-time charting capabilities.
- **Containerization:** Docker - Ensures portability and small image sizes (<200MB) with multi-stage builds.
- **Kubernetes:** k3s - Lightweight, preferred local Kubernetes distribution for this assignment.
- **CI/CD:** GitLab CI - Free tier, integrates seamlessly with GitLab for automation.

## Local Deployment Guide (Step-by-Step)
1. Clone the repository: `git clone <repo-url>`.
2. Install prerequisites: Docker, k3s, kubectl, Node.js (v18+), Python (3.9+).
3. For Docker Compose: `docker-compose up`. Access the frontend at http://localhost:3000.
4. For k3s:
   - Install k3s: `curl -sfL https://get.k3s.io | sh -`.
   - Apply manifests: `kubectl apply -f k8s/`.
   - Access the frontend via the NodePort (e.g., `http://<k3s-node-ip>:<nodeport>` from `kubectl get svc -n monitoring`).

## How to Run the CI/CD Pipeline
- Push to the `main` branch or create a merge request in GitLab.
- Check the CI/CD pipeline status in the GitLab CI/CD section.
- Deploy manually by triggering the `deploy` job.

## How to Access Frontend/Backend Services
- **Local (Docker Compose):** http://localhost:3000 (frontend), http://localhost:5000/metrics (backend).
- **k3s:** Use the NodePort from `kubectl get svc -n monitoring` (e.g., `http://<k3s-node-ip>:<nodeport>`).

## How to View Logs and Troubleshoot
- **Docker:** `docker logs <container-id>`.
- **k3s:** `kubectl logs -f deployment/backend -n monitoring`.
- Check probes and status: `kubectl describe pod <pod-name> -n monitoring`.
- Ensure images are pulled and ports are open.