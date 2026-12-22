const TIME_ZONE = "Europe/Brussels";

export type OpenStatus = { open: boolean; label: string };

function minutesOf(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

function nowInBrussels(now: Date): number {
  const parts = new Intl.DateTimeFormat("nl-BE", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return hour * 60 + minute;
}

export function getOpenStatus(
  openTime: string,
  closeTime: string,
  now: Date = new Date()
): OpenStatus {
  if (process.env.DEMO_MODE === "true") {
    return { open: true, label: "Nu open voor afhaling" };
  }
  const current = nowInBrussels(now);
  const open = minutesOf(openTime);
  const close = minutesOf(closeTime);
  if (current >= open && current < close) {
    return { open: true, label: `Open tot ${closeTime}` };
  }
  return { open: false, label: `Gesloten, opent om ${openTime}` };
}
