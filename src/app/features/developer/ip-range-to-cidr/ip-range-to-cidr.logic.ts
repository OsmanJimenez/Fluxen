import { ipRangeToCidrs } from '../../../infrastructure/developer/network-helpers';
export function computeRangeCidrs(startIp: string, endIp: string) {
  try { return { cidrs: ipRangeToCidrs(startIp, endIp), error: null as string | null }; }
  catch (e) { return { cidrs: [] as string[], error: e instanceof Error ? e.message : 'Error' }; }
}