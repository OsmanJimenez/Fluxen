export function compareBinaryBuffers(a: Uint8Array, b: Uint8Array) {
  const minLen = Math.min(a.length, b.length);
  let firstDiffOffset = -1;
  let diffBytes = Math.abs(a.length - b.length);
  for (let i = 0; i < minLen; i++) {
    if (a[i] !== b[i]) {
      if (firstDiffOffset === -1) firstDiffOffset = i;
      diffBytes++;
    }
  }
  if (firstDiffOffset === -1 && a.length !== b.length) firstDiffOffset = minLen;
  return { identical: diffBytes === 0, sizeA: a.length, sizeB: b.length, firstDiffOffset, diffBytes };
}