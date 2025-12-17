import { Hono } from "hono";
import {
  listPresents,
  randomPresent,
  addPresent,
  deletePresent,
  getPresent,
} from "./db/queries";

const app = new Hono();

app.get("/", (c) => {
  return c.text(
    "Welcome to the presents API!\n\nThese are all the available endpoints:\n\nGET /api/presents\nLists all presents in the database\n\nGET /api/presents/random\nLists a random present\n\nPOST /api/presents\nYou can add new presents, as long as you include 'present', 'from' and 'to' in the request body\n\nGET /api/presents/:id\nYou can get a specific present with its ID\n\nDELETE /api/presents/:id\nYou can delete a specific present with its ID"
  );
});

app.get("/api/presents", (c) => c.json(listPresents()));

app.get("/api/presents/random", (c) => c.json(randomPresent()));

app.post("/api/presents", async (c) => {
  const body = await c.req.json().catch(() => null);
  const present = (body?.present ?? "").toString().trim();
  const from = (body?.from ?? "").toString().trim();
  const to = (body?.to ?? "").toString().trim();
  if (!present || !from || !to)
    return c.json({ error: "required fields missing" }, 400);

  return c.json(addPresent(present, from, to), 201);
});

app.get("/api/presents/:id", (c) => {
  const id = Number(c.req.param("id"));
  return c.json(getPresent(id));
});

app.delete("/api/presents/:id", (c) => {
  const id = Number(c.req.param("id"));
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400);

  const res = deletePresent(id);
  if (res.changes === 0) return c.json({ error: "not found" }, 404);

  return c.json({ ok: true });
});

const port = Number(process.env.PORT) || 3000;

export default {
  port,
  fetch: app.fetch,
};
