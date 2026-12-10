import { analyzeIpv4Cidr } from '../../../infrastructure/developer/network-helpers';
export function computeSubnetInfo(cidr: string) {
  try { return { info: analyzeIpv4Cidr(cidr), error: null as string | null }; }
  catch (e) { return { info: null, error: e instanceof Error ? e.message : 'CIDR inválido' }; }
}