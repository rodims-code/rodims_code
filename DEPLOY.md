# VPS deployment

The site is a static Vite build served by Nginx in a multi-stage Docker image. Set the DNS A/AAAA records for your domain to the VPS before enabling HTTPS.

## Build and run

From the repository root:

```sh
docker build -t rodims-portfolio .
docker run -d --name rodims-portfolio --restart unless-stopped -p 127.0.0.1:8080:80 rodims-portfolio
```

Replace `TODO_DOMAIN` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with the production domain before building. The matching canonical and social metadata should use the same domain.

## HTTPS

Put Caddy in front of the container and point it at `127.0.0.1:8080`. Caddy obtains and renews Let's Encrypt certificates automatically once the domain resolves to the VPS and ports 80/443 are reachable:

```caddyfile
TODO_DOMAIN {
    reverse_proxy 127.0.0.1:8080
}
```

Alternatively, configure Nginx with a certificate managed by Certbot/Let's Encrypt and proxy requests to the container.

## Updates

Build a new image after pulling the updated source:

```sh
docker build -t rodims-portfolio .
```

Recreate the container using the same port mapping and restart policy, then verify the site and HTTPS endpoint.
