export function shortRelativeTime(datetimeStr: string) {
  if (!datetimeStr) return "";

  const clean = datetimeStr.split(".")[0];
  const past = new Date(clean.replace(" ", "T"));
  const now = new Date();

  let diff = (now.getTime() - past.getTime()) / 1000; // seconds
  if (diff < 0) diff = 0; // clamp future times to "0s"

  const units: [number, string][] = [
    [60, "s"], // → minutes
    [60, "m"], // → hours
    [24, "h"], // → days
    [30, "d"], // → months (approx)
    [12, "M"], // → years
    [Infinity, "y"], // fallback
  ];

  let unitIndex = 0;
  while (unitIndex < units.length - 1 && diff >= units[unitIndex][0]) {
    diff /= units[unitIndex][0];
    unitIndex++;
  }

  return `${Math.floor(diff)} ${units[unitIndex][1]}`;
}
