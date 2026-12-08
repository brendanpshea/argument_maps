import { z } from 'zod';
import type { ArgumentMap } from './types';

const point = z.object({ x: z.number().finite(), y: z.number().finite() });
const index = z.number().int().min(0);

const mapSchema = z.object({
  nodes: z.array(
    z.object({
      id: z.string().min(1),
      text: z.string(),
      source: z.union([z.object({ segment: index, start: index, end: index }), z.object({ bank: z.string() })]),
      position: point,
    }),
  ),
  relations: z.array(
    z.object({
      id: z.string().min(1),
      type: z.enum(['support', 'objection', 'explanation']),
      evaluation: z
        .object({
          type: z.enum(['deductive', 'inductive']).optional(),
          quality: z.enum(['valid', 'invalid', 'strong', 'weak']).optional(),
        })
        .optional(),
      from: z.array(z.string()).min(1),
      to: z.string(),
      position: point.optional(),
    }),
  ),
  conclusion: z.string().optional(),
});

/**
 * A map read from storage or a file, if it is one the app can show and grade:
 * the right shape, unique ids, and links only between claims that are on it.
 * Returns null otherwise (corrupt, hand-edited, or saved by an older version).
 */
export function parseMap(data: unknown): ArgumentMap | null {
  const parsed = mapSchema.safeParse(data);
  if (!parsed.success) return null;
  const map = parsed.data;
  const nodeIds = new Set(map.nodes.map((n) => n.id));
  const ids = [...map.nodes.map((n) => n.id), ...map.relations.map((r) => r.id)];
  if (new Set(ids).size !== ids.length) return null;
  for (const r of map.relations) {
    if (!nodeIds.has(r.to) || r.from.includes(r.to) || new Set(r.from).size !== r.from.length || !r.from.every((f) => nodeIds.has(f))) return null;
  }
  if (map.conclusion !== undefined && !nodeIds.has(map.conclusion)) return null;
  return map;
}
