import { isOpen } from './hours.js';

const SLOT_MS = 5 * 60 * 1000;
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

// Every 5-minute pickup time in the next 7 days when the café is open.
export function pickupSlots(from = new Date()) {
  const start = Math.ceil(from.getTime() / SLOT_MS) * SLOT_MS;
  const slots = [];
  for (let t = start; t < start + WEEK_MS; t += SLOT_MS) {
    const slot = new Date(t);
    if (isOpen(slot)) slots.push(slot.toISOString());
  }
  return slots;
}
