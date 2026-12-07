import { db } from 'sdk';
import { sql } from 'sdk/db';
import { counters } from '../schema.js';

export default async function incrementCount(_input, ctx) {
  const userId = ctx.initData.user.id;
  const [counter] = await db.insert(counters)
    .values({ userId, clicks: 1 })
    .onConflictDoUpdate({
      target: counters.userId,
      set: { clicks: sql`${counters.clicks} + 1` },
    })
    .returning()
    .run();

  return { clicks: counter.clicks };
}
