const DAYS: Record<string, number> = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6,
};

const dayNumber = (day: string): number =>
  DAYS[day.trim().slice(0, 3).toLowerCase()] ?? -1;

const toMinutes = (
  hour: string,
  minute: string | undefined,
  period: string,
): number => {
  let h = Number(hour) % 12;
  if (period.toUpperCase() === "PM") h += 12;
  return h * 60 + Number(minute ?? 0);
};

// Current weekday + minutes in a fixed timezone, so the result doesn't depend on
// the server's or the visitor's timezone.
const getNowInZone = (now: Date, timeZone: string) => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? "0";
  return {
    day: dayNumber(get("weekday")),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
};

const dayMatches = (dayPart: string, today: number): boolean => {
  const [start, end = start] = dayPart.split("-").map((d) => dayNumber(d));
  if (start < 0 || end < 0) return false;
  return start <= end
    ? today >= start && today <= end
    : today >= start || today <= end;
};

const SCHEDULE_RE =
  /^([A-Za-z]+(?:\s*-\s*[A-Za-z]+)?)\s*:\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)\s*-\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i;

export function isShopOpen(
  openingHours: string,
  now: Date = new Date(),
  timeZone = "Europe/Ljubljana",
): boolean {
  const { day, minutes } = getNowInZone(now, timeZone);

  for (const schedule of openingHours.split(",")) {
    const m = schedule.trim().match(SCHEDULE_RE);
    if (!m) continue;

    const [, dayPart, oh, om, op, ch, cm, cp] = m;
    if (!dayMatches(dayPart, day)) continue;

    const open = toMinutes(oh, om, op);
    let close = toMinutes(ch, cm, cp);
    if (close === 0) close = 24 * 60;

    if (minutes >= open && minutes < close) return true;
  }
  return false;
}
