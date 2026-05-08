import { describe, expect, test } from '@jest/globals';
import { calculateVolatility } from '../services/analytics';

describe('Alert and analytics utilities', () => {
  test('calculateVolatility returns zero for constant series', () => {
    expect(calculateVolatility([100, 100, 100])).toBe(0);
  });

  test('calculateVolatility returns positive number for varied prices', () => {
    expect(calculateVolatility([100, 110, 95, 105])).toBeGreaterThan(0);
  });
});
