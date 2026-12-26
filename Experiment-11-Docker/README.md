# Experiment 11: Docker

## Aim
To containerise the Node.js REST API using Docker.

## Steps to Run
docker build -t student-api .
docker run -d --name student-api -p 3000:3000 --env-file .env student-api
Open http://localhost:3000

## Result
The image was built and the API ran inside a container, connected to MongoDB Atlas.
