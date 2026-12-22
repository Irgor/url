# URL shortener

You give it a long URL, it gives you a short one. Open the short one and it takes you to the original.

Yes, there are a thousand of these already. That is not the point.

## Why am I building this

I come from Angular and I want to get good at React. I learn better by building something than by only watching courses, so I picked a project that is small enough to finish but still has the real parts: an API, a database, a front end, charts and a deploy.

I also wanted to do the whole thing myself, from the database to the server it runs on, and not only the front end.

## What works today

- [x] Create a short link
- [x] Redirect to the original URL
- [x] Everything runs in Docker
- [ ] React front end
- [ ] Click charts
- [ ] Tests
- [ ] Live at url.codigor.dev

## Stack

- **API:** Node 24, TypeScript, Express 5
- **Database:** Postgres 18 with Drizzle
- **Front end:** React with Vite

## Run it

You only need Docker.

```bash
cp .env.example .env
docker compose up -d --build
docker compose exec api npx drizzle-kit migrate
```

Create a link:

```bash
curl localhost:3000/shorten --json '{"url":"https://www.wikihow.com/Get-Rich-Quick"}'
```

Open the `shortened` URL from the response and you should land on the original page.

---

Built by [Igor Nascimento](https://codigor.dev)
