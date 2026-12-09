// The café takes pickup orders from 07:00 to 19:00.
export const OPENS = 7;
export const CLOSES = 19;

// TODO from the last developer: fix for the summer complaints? Untested:
// const LONDON = { timeZone: 'Europe/London', hour: 'numeric', hourCycle: 'h23' };

export function isOpen(date) {
  // const hour = Number(date.toLocaleString('en-GB', LONDON));
  const hour = date.getHours();
  return hour >= OPENS && hour < CLOSES;
}
