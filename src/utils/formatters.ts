export function formatDuration(minutes: number) {
  if (minutes === 240) return "Half day";
  if (minutes >= 120 && minutes % 60 === 0) return `${minutes / 60} hours`;
  if (minutes === 60) return "1 hour";
  return `${minutes} min`;
}

export function formatTiming(value: string) {
  return value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
