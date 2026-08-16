import { MODES, ModeId } from "./catalog";

export type OrderStage = "placed" | "preparing" | "on_the_way" | "arriving" | "delivered";

export type OrderRecord = {
  id: string;
  mode: ModeId;
  itemCount: number;
  total: number;
  createdAt: number;
  etaMs: number;
  waypoints: [number, number][]; // percentage coords in a 100x56 viewbox
};

// NOTE: in-memory store. Fine for a single dev/demo server process.
// On serverless (e.g. Vercel), each invocation may hit a cold instance and lose
// this map — see README "Scaling beyond the MVP" for swapping in Redis/Upstash.
const orders = new Map<string, OrderRecord>();

function seededRandom(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h << 5) - h + seed.charCodeAt(i);
    h |= 0;
  }
  return () => {
    h = (h * 1103515245 + 12345) & 0x7fffffff;
    return h / 0x7fffffff;
  };
}

function buildWaypoints(seed: string): [number, number][] {
  const rand = seededRandom(seed);
  const points: [number, number][] = [[4, 28 + (rand() - 0.5) * 10]];
  for (let i = 1; i < 4; i++) {
    points.push([4 + i * 30, 28 + (rand() - 0.5) * 30]);
  }
  points.push([96, 28 + (rand() - 0.5) * 10]);
  return points;
}

export function createOrder(mode: ModeId, itemCount: number, total: number): OrderRecord {
  const id = `${mode}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const [min, max] = MODES[mode].etaMinutesRange;
  const etaMinutes = min + Math.random() * (max - min);
  const record: OrderRecord = {
    id,
    mode,
    itemCount,
    total,
    createdAt: Date.now(),
    etaMs: etaMinutes * 60 * 1000,
    waypoints: buildWaypoints(id),
  };
  orders.set(id, record);
  return record;
}

function interpolate(waypoints: [number, number][], fraction: number): [number, number] {
  const segments = waypoints.length - 1;
  const scaled = fraction * segments;
  const idx = Math.min(Math.floor(scaled), segments - 1);
  const localT = scaled - idx;
  const [x1, y1] = waypoints[idx];
  const [x2, y2] = waypoints[idx + 1];
  return [x1 + (x2 - x1) * localT, y1 + (y2 - y1) * localT];
}

export function getOrderStatus(id: string) {
  const record = orders.get(id);
  if (!record) return null;

  const elapsed = Date.now() - record.createdAt;
  const fraction = Math.max(0, Math.min(1, elapsed / record.etaMs));

  let stage: OrderStage;
  if (fraction < 0.08) stage = "placed";
  else if (fraction < 0.28) stage = "preparing";
  else if (fraction < 0.85) stage = "on_the_way";
  else if (fraction < 1) stage = "arriving";
  else stage = "delivered";

  const position = interpolate(record.waypoints, fraction);
  const remainingMs = Math.max(0, record.etaMs - elapsed);

  return {
    id: record.id,
    mode: record.mode,
    itemCount: record.itemCount,
    total: record.total,
    stage,
    fraction,
    position,
    waypoints: record.waypoints,
    remainingMinutes: Math.ceil(remainingMs / 60000),
  };
}
