# FormFlow - Create Beautiful Forms in Seconds - Full-stack with Docker

A full-stack form application built with Docker.

Live App: http://13.51.79.89:8080
Repo: https://github.com/042breed/FormFlow---Create-beautiful-formals-in-seconds---Full-stack-with-Docker

# How to Run
git clone https://github.com/042breed/FormFlow---Create-beautiful-formals-in-seconds---Full-stack-with-Docker.git
docker compose up -d --build
Then open http://localhost:8080

# Check Containers
docker compose ps

# Deployment
Deployed on AWS EC2 with Docker Compose and GitHub Actions.
Images on Docker Hub: Frontend v1.0.0, Backend v1.0.0

# Rollback Test
git revert HEAD --no-edit
git push
Verified app returned from BROKEN TEST back to FormFlow.

# Author
042breed
