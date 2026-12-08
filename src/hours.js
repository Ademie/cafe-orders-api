// The café takes pickup orders from 07:00 to 19:00.
export const OPENS = 7;
export const CLOSES = 19;

export function isOpen(date) {
  // TODO from the last developer: fix for the summer complaints? Untested:
  // const hour = Number(date.toLocaleString('en-GB', { timeZone: 'Europe/London', hour: 'numeric', hourCycle: 'h23' }));
  const hour = date.getHours();
  return hour >= OPENS && hour < CLOSES;
}
