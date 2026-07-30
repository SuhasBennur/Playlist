# Stage 1: Build the React application
FROM node:20-alpine AS build
WORKDIR /app

# Copy dependency files and cleanly install them
COPY package.json package-lock.json ./
RUN npm ci 

# Copy the source code and build the static files
COPY . .
RUN npm run build 

# Stage 2: Serve the application with Nginx
FROM nginx:alpine AS production

# Copy the built assets from Stage 1 to the Nginx server
# Note: If your app was created with Vite, change /app/build to /app/dist
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80 
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]