# Jenkins CI/CD - Express Frontend

Express frontend for the Jenkins CI/CD assignment. Runs on port **3000** with pm2 on an AWS EC2 instance and is deployed by a Jenkins pipeline on every push.

It shows a form (name, email). On submit, the data is sent to the Flask backend (`BACKEND_URL/submit`) and the page shows **Data submitted successfully** or the error message on the same page.

## Run locally

```bash
npm install
cp .env.example .env      # BACKEND_URL=http://localhost:5000
npm start
```

Run tests: `npm test`

## CI/CD

`Jenkinsfile` stages: Pull Latest Code -> Install Dependencies (`npm install`, Node.js from the NodeJS plugin) -> Test -> Deploy (`git pull`, `npm install`, `pm2 restart express-app`) -> Health Check.
A GitHub webhook (`http://<EC2-public-IP>:8080/github-webhook/`) starts the pipeline on every push.
