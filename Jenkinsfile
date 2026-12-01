pipeline {
    agent any

    stages {
        stage('Build Docker Image') {
            steps {
                sh 'docker build -t devops-app:latest .'
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    docker rm -f devops-container || true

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
