export function bpmToIntervalMs(bpm: number): number {
  const clamped = Math.max(30, Math.min(260, bpm));
  return 60000 / clamped;
}