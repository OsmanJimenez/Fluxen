export async function computeAllFileHashes(bytes: Uint8Array) {
  const buf = new Uint8Array(new ArrayBuffer(bytes.length)); buf.set(bytes);
  const toHex = (ab: ArrayBuffer) => Array.from(new Uint8Array(ab)).map((b) => b.toString(16).padStart(2, '0')).join('');
  const [sha1, sha256, sha384, sha512] = await Promise.all([
    crypto.subtle.digest('SHA-1', buf).then(toHex),
    crypto.subtle.digest('SHA-256', buf).then(toHex),
    crypto.subtle.digest('SHA-384', buf).then(toHex),
    crypto.subtle.digest('SHA-512', buf).then(toHex),
  ]);
  return { sha1, sha256, sha384, sha512 };
}