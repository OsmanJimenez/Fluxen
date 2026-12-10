import { analyzeIpv4Cidr, intToIpv4, ipv4ToInt } from '../../../infrastructure/developer/network-helpers';
export function splitCidrSubnets(cidr: string, newPrefix: number) {
  try {
    const base = analyzeIpv4Cidr(cidr);
    if (newPrefix < base.prefix || newPrefix > 32) throw new Error(`El nuevo prefijo debe estar entre /${base.prefix} y /32.`);
    const count = Math.pow(2, newPrefix - base.prefix);
    if (count > 256) throw new Error(`Demasiadas subredes (${count}); máximo 256 en vista previa.`);
    const step = Math.pow(2, 32 - newPrefix);
    const start = ipv4ToInt(base.network);
    const subnets = Array.from({ length: count }, (_, i) => analyzeIpv4Cidr(`${intToIpv4((start + i * step) >>> 0)}/${newPrefix}`));
    return { subnets, error: null as string | null };
  } catch (e) { return { subnets: [], error: e instanceof Error ? e.message : 'Error' }; }
}