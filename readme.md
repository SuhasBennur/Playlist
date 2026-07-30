To setup and run this code

1. Create a .dockerignore file
2. Create the Dockerfile
3. Build the Docker Image
    docker build -t my-playlist .
4. Run the Docker Container
    docker run -p 3000:80 my-playlist
5. Search this in browser
    localhost:3000

Now Code has been updated with live stream to using volume
1. Create a Development Dockerfile
    Dockerfile.dev
2. Configure Vite for Docker
    "scripts": {
  "dev": "vite --host",
  "build": "vite build",
  // ... other scripts
}
3. Create the docker-compose.yml File
4. Run Docker Compose
    docker compose up 
5. To Off the docker
    docker compose down or ctrl+c in terminal