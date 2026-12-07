import { db } from 'sdk';
import { eq } from 'sdk/db';
import { counters } from '../schema.js';

export default async function getCount(_input, ctx) {
  const userId = ctx.initData.user.id;
  const counter = await db.select().from(counters)
    .where(eq(counters.userId, userId))
    .get();

  return { clicks: counter?.clicks ?? 0 };
}
