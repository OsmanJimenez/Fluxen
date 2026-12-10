export interface AsciiRow { dec: number; hex: string; oct: string; bin: string; repr: string; }
const CTRL = ['NUL','SOH','STX','ETX','EOT','ENQ','ACK','BEL','BS','TAB','LF','VT','FF','CR','SO','SI','DLE','DC1','DC2','DC3','DC4','NAK','SYN','ETB','CAN','EM','SUB','ESC','FS','GS','RS','US'];
export function buildAsciiTable(filter = ''): AsciiRow[] {
  const q = filter.trim().toLowerCase();
  const rows: AsciiRow[] = [];
  for (let i = 0; i < 128; i++) {
    const repr = i < 32 ? CTRL[i] : i === 32 ? 'SPACE' : i === 127 ? 'DEL' : String.fromCharCode(i);
    const row: AsciiRow = { dec: i, hex: i.toString(16).toUpperCase().padStart(2, '0'), oct: i.toString(8).padStart(3, '0'), bin: i.toString(2).padStart(7, '0'), repr };
    if (!q || String(i) === q || row.hex.toLowerCase().includes(q) || repr.toLowerCase().includes(q)) rows.push(row);
  }
  return rows;
}