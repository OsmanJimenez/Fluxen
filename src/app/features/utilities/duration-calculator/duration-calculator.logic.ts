export function parseDurationLine(line: string): number {
  const s = line.trim();
  if (!s) return 0;
  const colon = s.match(/^(\d+):(\d{1,2})(?::(\d{1,2}))?$/);
  if (colon) {
    return colon[3] !== undefined ? Number(colon[1]) * 3600 + Number(colon[2]) * 60 + Number(colon[3]) : Number(colon[1]) * 60 + Number(colon[2]);
  }
  let sec = 0;
  for (const m of s.matchAll(/(\d+(?:\.\d+)?)\s*(d|h|m|s)/gi)) {
    const v = Number(m[1]); const u = m[2].toLowerCase();
    sec += u === 'd' ? v * 86400 : u === 'h' ? v * 3600 : u === 'm' ? v * 60 : v;
  }
  return sec;
}
export function sumDurations(raw: string) {
  const totalSeconds = Math.round(raw.split(/\r?\n/).reduce((a, l) => a + parseDurationLine(l), 0));
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  const hms = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  const iso8601 = `PT${h ? h + 'H' : ''}${m ? m + 'M' : ''}${s || (!h && !m) ? s + 'S' : ''}`;
  return { totalSeconds, hms, iso8601 };
}