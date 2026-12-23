# serafines.de

Static website of Serafines Consult (Next.js, exported to plain files).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # writes out/
```

Hosting: Cloudflare Workers static assets (`wrangler.jsonc`).
In Cloudflare, set the build command to `npm run build` and keep the deploy command `npx wrangler deploy`.

The site has no server code and needs no secrets.
