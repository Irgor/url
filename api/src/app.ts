import express from "express";
import { randomInt } from "node:crypto";
import { db } from "../db/index.ts";
import { Urls, urls } from "../db/schema.ts";
import { eq, max } from "drizzle-orm";

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.send({ status: "ok" });
});

const baseUrl = process.env.baseUrl ?? "http://127.0.0.1:3000";
const alphabet =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const DEFAULT_HASH_SIZE = 5;

function generateCode(size: number): string {
  return Array.from(
    { length: size },
    () => alphabet[randomInt(alphabet.length)],
  ).join("");
}

async function saveUrl(source: string, maxTries = 3): Promise<(typeof Urls)[]> {
  const hash = generateCode(DEFAULT_HASH_SIZE);

  const row = {
    source,
    hash,
    shortened: `${baseUrl}/r/${hash}`,
  };

  return await db
    .insert(urls)
    .values(row)
    .returning()
    .catch((e) => {
      if (e.cause?.code === "23505" && maxTries > 0) {
        return saveUrl(source, maxTries - 1);
      }

      throw new Error("could not save url", { cause: e });
    });
}

app.post("/shorten", async (req, res) => {
  const url = req.body?.url;

  if (!url) {
    res.statusCode = 400;
    res.send({ error: true, message: "missing url" });
    return;
  }

  const isSafeUrl =
    URL.canParse(url) && ["http:", "https:"].includes(new URL(url).protocol);

  if (!isSafeUrl) {
    res.statusCode = 400;
    res.send({ error: true, message: "bad url" });
    return;
  }

  const result = await saveUrl(url).catch((e) => {
    console.error(e);
    res.statusCode = 503;
    res.send({ error: true, message: "server failed to shorten url" });
    return;
  });

  if (!result) {
    return;
  }

  res.send({ ...result.pop(), status: "ok" });
});

app.get("/r/:hash", async (req, res) => {
  const hash = req.params.hash;

  if (!hash) {
    res.redirect(`${baseUrl}/health`);
    return;
  }

  const url = (await db.select().from(urls).where(eq(urls.hash, hash))).pop();

  if (!url) {
    res.redirect(`${baseUrl}/health`);
    return;
  }

  res.redirect(url.source);
  return;
});

export { app };
