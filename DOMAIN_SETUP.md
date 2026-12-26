# Domain and routing — faunapoolen.se

Faunapoolen is live on the Mac mini through the standard static-IP path:

```text
DNS -> 81.170.132.41 -> router TCP 80/443 -> nginx -> 127.0.0.1:3040
```

The root [GO-LIVE.md](../GO-LIVE.md), [SERVER-STANDARD.md](../SERVER-STANDARD.md), and
[SERVER-INVENTORY.md](../SERVER-INVENTORY.md) own shared routing, TLS, release, and operations
policy. This file records only Faunapoolen-specific values.

## Public contract

- canonical origin: `https://faunapoolen.se`
- alternate hostname: `www.faunapoolen.se`, redirected to the apex
- app listener: `127.0.0.1:3040`
- web service: `com.faunapoolen.server`
- health: `http://127.0.0.1:3040/healthz`
- active nginx file: `/opt/homebrew/etc/nginx/servers/faunapoolen.se.conf`
- source examples: `ops/faunapoolen.nginx.conf.example` and
  `ops/faunapoolen.nginx.live.conf.example`

HTTP and `www` redirect to the canonical HTTPS apex while preserving the request path. Only the
apex HTTPS block proxies to the app. The ACME webroot remains available on port 80, and the shared
certificate-renewal service owns renewal.

`public/CNAME` is intentionally absent. Do not add GitHub Pages or another public host without an
explicit hosting change.

## Administration and data

[AquaHub](https://aquahub.me) owns administration, data and background work. This website has a single web process. Keep only the two site credentials `AQUAHUB_PRODUCTION_TOKEN` and `AQUAHUB_DEVELOPMENT_TOKEN` in the private `.env.web` file (0600). The server calls the versioned site API over loopback on port 3080 in production and 4325 in development. Missing site credentials stop startup. Public visitors never receive these keys.

Old administrator bookmarks redirect to AquaHub. The website has no sign-in API, database or delivery worker. Use AquaHub for backups and recovery of active records. Keep historical recovery copies separate.

## Private proposals

The customer URL is `/proposal/<code>`. Aqua Hub must confirm a current publication before the website serves the application shell. Its scoped API supplies the snapshot, selected images and matching PDF. The separate `/proposal/draft` shell receives content only from the signed-in Aqua Hub window. Keep these paths outside the sitemap, prerender and response cache. Test the public route, download, update and withdrawal with synthetic records only.

## Verification

Use the paired release workflow for browser and server changes. Check the home page, the public package feed, legacy redirects and the absence of local sign-in endpoints. Do not send live test enquiries without authorization.
