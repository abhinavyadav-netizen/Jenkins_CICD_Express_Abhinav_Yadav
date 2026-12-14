pipeline {
    agent any

    // Node.js from the NodeJS plugin (Manage Jenkins -> Tools -> NodeJS installations)
    tools {
        nodejs 'NodeJS-20'
    }

    // Run this pipeline automatically on every push (GitHub webhook)
    triggers {
        githubPush()
    }

    environment {
        REPO_URL    = 'https://github.com/abhinavyadav-netizen/Jenkins_CICD_Express_Abhinav_Yadav.git'
        APP_USER    = 'ubuntu'
        APP_DIR     = '/home/ubuntu/Jenkins_CICD_Express_Abhinav_Yadav'
        PM2_NAME    = 'express-app'
        BACKEND_URL = 'http://localhost:5000'
    }

    stages {
        stage('Pull Latest Code') {
            steps {
                git branch: 'main', url: "${REPO_URL}"
                sh 'git log -1 --oneline'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'node -v && npm -v'
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                // Update the live app folder and restart it with pm2 (as the ubuntu user)
                sh '''
                    sudo -H -u ${APP_USER} bash -c "
                        cd ${APP_DIR} &&
                        git pull origin main &&
                        npm install &&
                        BACKEND_URL=${BACKEND_URL} pm2 restart ${PM2_NAME} --update-env &&
                        pm2 save
                    "
                '''
            }
        }

        stage('Health Check') {
            steps {
                sh '''
                    sleep 3
                    curl -s -o /dev/null -w "GET / -> HTTP %{http_code}\\n" http://localhost:3000/
                '''
            }
        }
    }

    post {
        success {
            echo 'Express app deployed successfully on port 3000'
        }
        failure {
            echo 'Express pipeline failed - check the logs above'
        }
    }
}
