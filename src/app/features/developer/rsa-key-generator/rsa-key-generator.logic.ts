import { generateRsaPemPair } from '../../../infrastructure/developer/crypto-dev-helpers';
export async function createRsaKeys(bits: 2048 | 3072 | 4096 = 2048) { return generateRsaPemPair(bits); }