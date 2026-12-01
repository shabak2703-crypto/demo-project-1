pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    credentialsId: 'github-credentials',
                    url: 'https://github.com/shabak2703-crypto/demo-project-1.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t devops-app:latest .'
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    docker stop devops-container || true
                    docker rm devops-container || true

                    docker run -d \
                      --name devops-container \
                      --restart unless-stopped \
                      -p 3000:3000 \
                      devops-app:latest
                '''
            }
        }
    }
}
