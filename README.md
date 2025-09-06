# Vidyaaz Microservices (Dockerized)

This setup provides a simple microservices architecture using Node.js + Express, a Gateway at `api.vidyaaz.com` (mapped to port 5000), and internal services communicating over a private Docker network. Swagger UI is available to explore endpoints in real time.

## Services
- Gateway (port 5000, public)
- Courses service (port 5001, internal)
- Students service (port 5002, internal)

## Run locally with Docker

Prerequisites: Docker Desktop.

```bash
# from micros/
docker compose up --build
```

Once running:
- Gateway Swagger: http://localhost:5000/docs
- Courses Swagger (via gateway proxy): http://localhost:5000/courses/docs
- Students Swagger (via gateway proxy): http://localhost:5000/students/docs

Example APIs (through gateway):
- GET http://localhost:5000/courses/api/v1/courses
- GET http://localhost:5000/students/api/v1/students
- Health: http://localhost:5000/health

## Domain: api.vidyaaz.com

Point DNS `api.vidyaaz.com` to your server. If using a reverse proxy (Nginx/Caddy/Traefik), map incoming traffic on 80/443 to the gateway container's port 5000. For TLS, terminate at the proxy and forward to the gateway over the internal Docker network.

## Port policy
- Public entry starts at 5000 (gateway).
- Internal services listen on 5001, 5002 ... and are only exposed to the Docker network (not published to host).

## Development notes
- Entry point for each service is `server.js`.
- Add more services under `micros/<service>/` with the same pattern (package.json, server.js, Dockerfile).
- To make a service visible via gateway, add a proxy rule in `micros/gateway/server.js` similar to courses/students, and add the service to `docker-compose.yml`.
