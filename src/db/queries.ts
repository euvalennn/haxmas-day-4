import { db } from "./index";
import { presents } from "./schema";
import { eq, desc, sql } from "drizzle-orm";

export function listPresents() {
  return db.select().from(presents).orderBy(desc(presents.id)).all();
}

export function randomPresent() {
  if (db.select().from(presents).all().length === 0) return [];
  return db
    .select()
    .from(presents)
    .orderBy(sql`RANDOM()`)
    .limit(1)
    .all();
}

export function getPresent(id: number) {
  return db.select().from(presents).where(eq(presents.id, id)).all();
}

export function addPresent(present: string, from: string, to: string) {
  const createdAt = Math.floor(Date.now() / 1000);

  const res = db
    .insert(presents)
    .values({
      present,
      from,
      to,
      createdAt,
    })
    .run();

  return { id: Number(res.lastInsertRowid) };
}

export function deletePresent(id: number) {
  const res = db.delete(presents).where(eq(presents.id, id)).run();
  return { changes: res.changes };
}
