// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest';
import { sha256Hex, verifyPin } from './crypto';
import { WEDDING_CONFIG } from '../config/wedding';

beforeAll(async () => {
  if (!globalThis.crypto?.subtle) {
    // @ts-expect-error Node 18 requires explicit webcrypto binding in unit tests
    const { webcrypto } = await import('node:crypto');
    Object.defineProperty(globalThis, 'crypto', {
      value: webcrypto,
      configurable: true,
    });
  }
});

describe('studio PIN verification', () => {
  it('matches the configured default SHA-256 PIN digest for 1801', async () => {
    expect(await sha256Hex('1801')).toBe(WEDDING_CONFIG.studio.defaultPinHash);
    expect(await verifyPin('1801', WEDDING_CONFIG.studio.defaultPinHash)).toBe(true);
  });

  it('rejects empty or incorrect PIN inputs', async () => {
    expect(await verifyPin('', WEDDING_CONFIG.studio.defaultPinHash)).toBe(false);
    expect(await verifyPin('9999', WEDDING_CONFIG.studio.defaultPinHash)).toBe(false);
  });
});
