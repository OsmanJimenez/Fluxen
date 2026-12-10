export type JwtTimeStatus = 'valid' | 'expired' | 'not-yet-valid' | 'no-expiry';

export interface JwtClaimDate {
  readonly claim: 'iat' | 'nbf' | 'exp';
  readonly label: string;
  readonly epochSeconds: number;
  readonly isoString: string;
}

export interface JwtInspectResult {
  readonly header: Record<string, unknown>;
  readonly payload: Record<string, unknown>;
  readonly headerJson: string;
  readonly payloadJson: string;
  readonly signatureSegment: string;
  readonly algorithm: string;
  readonly tokenType: string;
  readonly timeStatus: JwtTimeStatus;
  readonly timeStatusLabel: string;
  readonly timeStatusTone: 'success' | 'error' | 'warning' | 'neutral';
  readonly dates: readonly JwtClaimDate[];
}

export function decodeBase64UrlToUtf8(segment: string): string {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const padded = normalized + '='.repeat(padLen);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function inspectJwtToken(rawToken: string, nowEpochSeconds = Math.floor(Date.now() / 1000)): JwtInspectResult {
  const trimmed = rawToken.trim().replace(/^Bearer\s+/i, '');
  if (!trimmed) {
    throw new Error('Pega un JWT en formato header.payload.signature.');
  }

  const parts = trimmed.split('.');
  if (parts.length !== 3) {
    throw new Error(`Un JWT válido debe tener exactamente 3 segmentos separados por punto (se encontraron ${parts.length}).`);
  }

  let header: Record<string, unknown>;
  let payload: Record<string, unknown>;
  try {
    header = JSON.parse(decodeBase64UrlToUtf8(parts[0])) as Record<string, unknown>;
  } catch {
    throw new Error('No se pudo decodificar el encabezado (header) Base64URL como JSON válido.');
  }

  try {
    payload = JSON.parse(decodeBase64UrlToUtf8(parts[1])) as Record<string, unknown>;
  } catch {
    throw new Error('No se pudo decodificar el cuerpo (payload) Base64URL como JSON válido.');
  }

  const dates: JwtClaimDate[] = [];
  const registerDate = (claim: 'iat' | 'nbf' | 'exp', label: string) => {
    const val = payload[claim];
    if (typeof val === 'number' && Number.isFinite(val)) {
      dates.push({
        claim,
        label,
        epochSeconds: val,
        isoString: new Date(val * 1000).toISOString(),
      });
    }
  };
  registerDate('iat', 'Emitido (iat)');
  registerDate('nbf', 'Válido desde (nbf)');
  registerDate('exp', 'Expira (exp)');

  let timeStatus: JwtTimeStatus = 'no-expiry';
  let timeStatusLabel = 'Sin claim exp';
  let timeStatusTone: 'success' | 'error' | 'warning' | 'neutral' = 'neutral';

  const exp = typeof payload['exp'] === 'number' ? payload['exp'] : null;
  const nbf = typeof payload['nbf'] === 'number' ? payload['nbf'] : null;

  if (exp !== null && nowEpochSeconds >= exp) {
    timeStatus = 'expired';
    timeStatusLabel = 'Expirado';
    timeStatusTone = 'error';
  } else if (nbf !== null && nowEpochSeconds < nbf) {
    timeStatus = 'not-yet-valid';
    timeStatusLabel = 'Aún no vigente (nbf)';
    timeStatusTone = 'warning';
  } else if (exp !== null) {
    timeStatus = 'valid';
    timeStatusLabel = 'Vigente en tiempo';
    timeStatusTone = 'success';
  }

  return {
    header,
    payload,
    headerJson: JSON.stringify(header, null, 2),
    payloadJson: JSON.stringify(payload, null, 2),
    signatureSegment: parts[2],
    algorithm: typeof header['alg'] === 'string' ? header['alg'] : 'desconocido',
    tokenType: typeof header['typ'] === 'string' ? header['typ'] : 'JWT',
    timeStatus,
    timeStatusLabel,
    timeStatusTone,
    dates,
  };
}
