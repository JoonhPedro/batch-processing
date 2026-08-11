import { describe, it, expect } from 'vitest';
import {
  csvField,
  formatColors,
  safeJsonParse,
} from '../../../src/utils/format';

describe('format.ts Utils', () => {
  describe('csvField', () => {
    it('should return an empty string for null or undefined', () => {
      expect(csvField(null)).toBe('');
      expect(csvField(undefined)).toBe('');
    });

    it('should wrap in quotes and escape existing quotes per RFC 4180', () => {
      expect(csvField('Flamengo, RJ')).toBe('"Flamengo, RJ"');
      expect(csvField('O "Mengo"')).toBe('"O ""Mengo"""');
    });

    it('should prevent Formula Injection by prefixing single quotes', () => {
      expect(csvField("=CMD|' /C calc'!A1")).toBe("'=CMD|' /C calc'!A1");
      expect(csvField('+12345')).toBe("'+12345");
    });

    it('should process arrays and join them with commas', () => {
      expect(csvField(['1', 'Flamengo', 'Série A'])).toBe('1,Flamengo,Série A');
    });
  });

  describe('formatColors', () => {
    it('should join an array of colors with a pipe', () => {
      expect(formatColors(['vermelho', 'preto'])).toBe('vermelho|preto');
    });

    it('should return the trimmed string if provided outside an array (contract break)', () => {
      expect(formatColors('  vermelho  ')).toBe('vermelho');
    });

    it('should return an empty string if absent', () => {
      expect(formatColors(null)).toBe('');
    });
  });

  describe('safeJsonParse', () => {
    it('should parse a valid JSON object', () => {
      const result = safeJsonParse<{ name: string }>('{"name": "Vasco"}');
      expect(result).toEqual({ name: 'Vasco' });
    });

    it('should return null for invalid JSON, primitives, or arrays', () => {
      expect(safeJsonParse('invalid json')).toBeNull();
      expect(safeJsonParse('12345')).toBeNull();
      expect(safeJsonParse('["array"]')).toBeNull();
    });
  });
});
