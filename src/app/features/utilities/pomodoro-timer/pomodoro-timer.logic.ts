export type PomodoroPhase = 'focus' | 'shortBreak' | 'longBreak';
export function getPomodoroDuration(phase: PomodoroPhase): number {
  return phase === 'focus' ? 25 * 60 : phase === 'shortBreak' ? 5 * 60 : 15 * 60;
}
export function formatPomodoro(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}