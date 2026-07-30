To setup and run this code

1. Create a .dockerignore file
2. Create the Dockerfile
3. Build the Docker Image
    docker build -t my-playlist .
4. Run the Docker Container
    docker run -p 3000:80 my-playlist
5. Search this in browser
    localhost:3000