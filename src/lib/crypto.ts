export async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export async function verifyPin(input: string, expectedHash: string): Promise<boolean> {
  if (!input.trim()) return false;
  const computed = await sha256Hex(input.trim());
  return computed === expectedHash.toLowerCase();
}
