import { ipv4ToInt } from '../../../infrastructure/developer/network-helpers';
export function convertIpv4Representations(ip: string) {
  try {
    const n = ipv4ToInt(ip);
    const hex = n.toString(16).toUpperCase().padStart(8, '0');
    const bin = n.toString(2).padStart(32, '0').match(/.{8}/g)!.join('.');
    const ipv6Mapped = `::ffff:${hex.slice(0, 4).toLowerCase()}:${hex.slice(4).toLowerCase()}`;
    return { integer: String(n), hex: '0x' + hex, binary: bin, ipv6Mapped, error: null as string | null };
  } catch (e) {
    return { integer: '', hex: '', binary: '', ipv6Mapped: '', error: e instanceof Error ? e.message : 'IPv4 inválida' };
  }
}