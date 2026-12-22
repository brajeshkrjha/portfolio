import { cacheLife } from "next/cache";

/**
 * Years since `start` ("YYYY-MM"), to one decimal, never rounded up.
 * The starting month and the current month both count.
 */
export function yearsSince(start: string, now: Date) {
  const [year, month] = start.split("-").map(Number);
  const months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month) + 1;
  return Math.floor((months * 10) / 12) / 10;
}

/** Worked out again once a day, so the page stays static and never goes out of date. */
export async function getYearsSince(start: string) {
  "use cache";
  cacheLife("days");
  return yearsSince(start, new Date());
}
