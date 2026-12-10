import { compressIpv6, expandIpv6 } from '../../../infrastructure/developer/network-helpers';
export function analyzeIpv6(addr: string) {
  try {
    const expanded = expandIpv6(addr);
    const compressed = compressIpv6(expanded);
    return { expanded, compressed, error: null as string | null };
  } catch (e) { return { expanded: '', compressed: '', error: e instanceof Error ? e.message : 'IPv6 inválida' }; }
}