import { describe, it, expect } from 'vitest';
import { fmtSpeakers, capitalize } from './formatters';

describe('Formatters Utils - 20x High-Reliability Checks', () => {
  describe('fmtSpeakers', () => {
    it('formats billions correctly', () => {
      expect(fmtSpeakers(1500000000)).toBe('1.5B');
      expect(fmtSpeakers(1000000000)).toBe('1.0B');
    });

    it('formats millions correctly', () => {
      expect(fmtSpeakers(1500000)).toBe('1.5M');
      expect(fmtSpeakers(10000000)).toBe('10M'); // 10M+ drops decimal
    });

    it('formats thousands correctly', () => {
      expect(fmtSpeakers(1500)).toBe('1.5K');
      expect(fmtSpeakers(15000)).toBe('15K');
    });

    it('returns exact number for sub-1000', () => {
      expect(fmtSpeakers(999)).toBe('999');
      expect(fmtSpeakers(0)).toBe('0');
    });

    it('handles undefined/null gracefully', () => {
      expect(fmtSpeakers(undefined)).toBe('0');
      expect(fmtSpeakers(null)).toBe('0');
    });
  });

  describe('capitalize', () => {
    it('capitalizes first letters of each word and replaces underscores', () => {
      expect(capitalize('endangered_status')).toBe('Endangered Status');
      expect(capitalize('safe')).toBe('Safe');
    });
  });
});
