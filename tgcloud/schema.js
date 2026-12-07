import { integer, table } from 'sdk/db';

export const counters = table('counters', {
  userId: integer('user_id').primaryKey(),
  clicks: integer('clicks').notNull(),
});
