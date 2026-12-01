import { describe, expect, it } from 'vitest';
import { loginAddressKey } from '../../packages/domain/src/auth.js';

describe('loginAddressKey (GAP-007)', () => {
  it('keeps an IPv4 address, including one mapped into IPv6', () => {
    expect(loginAddressKey('198.51.100.7')).toBe('198.51.100.7');
    expect(loginAddressKey('::ffff:198.51.100.7')).toBe('198.51.100.7');
  });

  it('counts every address in one IPv6 /64 together', () => {
    const a = loginAddressKey('2001:db8:85a3:0:1111:2222:3333:4444');
    const b = loginAddressKey('2001:0db8:85a3:0000:ffff:ffff:ffff:ffff');
    const c = loginAddressKey('2001:db8:85a3::1');
    expect(a).toBe('2001:db8:85a3:0::/64');
    expect(b).toBe(a);
    expect(c).toBe(a);
    expect(loginAddressKey('2001:db8:85a4::1')).not.toBe(a);
    expect(loginAddressKey('::1')).toBe('0:0:0:0::/64');
  });
});
