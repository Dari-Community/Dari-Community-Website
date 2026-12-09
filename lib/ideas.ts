import { Redis } from "@upstash/redis";
import { createHash } from "node:crypto";

// Vercel's Upstash integration adds KV_REST_API_* (newer ones add UPSTASH_REDIS_REST_*).
export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL ?? "",
  token: process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN ?? "",
});

export type Idea = {
  id: string;
  title: string;
  purpose: string;
  description: string;
  createdAt: number;
  votes: number;
};

const IDEAS = "ideas:data"; // hash: id -> idea JSON
const RANKING = "ideas:votes"; // sorted set: id -> vote count

/** One-way hash so no raw IP or fingerprint is ever stored. */
export function hash(value: string) {
  const salt = process.env.VOTE_SALT ?? "dari-community";
  return createHash("sha256").update(`${salt}:${value}`).digest("hex").slice(0, 32);
}

export async function getRankedIdeas(): Promise<Idea[]> {
  const ranking = await redis.zrange<string[]>(RANKING, 0, -1, { rev: true, withScores: true });
  if (!ranking.length) return [];

  const ids: string[] = [];
  const scores: Record<string, number> = {};
  for (let i = 0; i < ranking.length; i += 2) {
    ids.push(String(ranking[i]));
    scores[String(ranking[i])] = Number(ranking[i + 1]);
  }

  const raw = await redis.hmget<Record<string, Omit<Idea, "votes">>>(IDEAS, ...ids);
  return ids
    .map((id) => (raw?.[id] ? { ...raw[id], votes: scores[id] } : null))
    .filter((idea): idea is Idea => idea !== null)
    .sort((a, b) => b.votes - a.votes || a.createdAt - b.createdAt);
}

export async function addIdea(idea: Omit<Idea, "votes">) {
  await redis.hset(IDEAS, { [idea.id]: idea });
  await redis.zadd(RANKING, { score: 0, member: idea.id });
}

/** Which idea (if any) this device already voted for. */
export async function getVoteOf(deviceId: string | undefined) {
  if (!deviceId) return null;
  return redis.get<string>(`vote:device:${hash(deviceId)}`);
}

/**
 * Casts one vote atomically. The vote is rejected if this device cookie,
 * this browser fingerprint, or this saved local token has voted before,
 * and a single network (IP) is capped at a few votes per day.
 * Everything runs inside one Lua script so two fast clicks can't both win.
 */
const VOTE_SCRIPT = `
for i = 1, 3 do
  if redis.call('EXISTS', KEYS[i]) == 1 then return 'ALREADY' end
end
local ipCount = tonumber(redis.call('GET', KEYS[4]) or '0')
if ipCount >= tonumber(ARGV[2]) then return 'NETWORK_LIMIT' end
if redis.call('ZSCORE', KEYS[5], ARGV[1]) == false then return 'NO_IDEA' end
for i = 1, 3 do redis.call('SET', KEYS[i], ARGV[1]) end
redis.call('INCR', KEYS[4])
redis.call('EXPIRE', KEYS[4], 86400)
redis.call('ZINCRBY', KEYS[5], 1, ARGV[1])
return 'OK'
`;

export const MAX_VOTES_PER_NETWORK_PER_DAY = 5;

export async function castVote(ideaId: string, ids: { device: string; fingerprint: string; local: string; ip: string }) {
  return redis.eval<string[], string>(
    VOTE_SCRIPT,
    [
      `vote:device:${hash(ids.device)}`,
      `vote:fp:${hash(ids.fingerprint)}`,
      `vote:local:${hash(ids.local)}`,
      `vote:ip:${hash(ids.ip)}`,
      RANKING,
    ],
    [ideaId, String(MAX_VOTES_PER_NETWORK_PER_DAY)],
  );
}

/** Simple rate limit for new ideas: 3 per device per day. */
export async function canSubmitIdea(deviceId: string) {
  const key = `ideas:limit:${hash(deviceId)}`;
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, 86400);
  return count <= 3;
}

export async function deleteIdea(id: string) {
  await redis.hdel(IDEAS, id);
  await redis.zrem(RANKING, id);
}
