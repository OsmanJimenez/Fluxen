export function computeChmod(u: number, g: number, o: number) {
  const toSym = (n: number) => ((n & 4) ? 'r' : '-') + ((n & 2) ? 'w' : '-') + ((n & 1) ? 'x' : '-');
  const octal = `${u}${g}${o}`;
  const symbolic = toSym(u) + toSym(g) + toSym(o);
  const umask = `0${7 - u}${7 - g}${7 - o}`;
  return { octal, symbolic, command: `chmod ${octal} archivo`, umask };
}