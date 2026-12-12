import { describe, expect, it } from 'vitest';

import '../../src/node/utils.node.js';
import { extractMWBDate, extractWTStudyDate } from '../../src/common/date_parser.js';
import { extractSourceEnhanced } from '../../src/common/parsing_rules.js';

const CODE = 'KHA';

describe(`[${CODE}] rules`, () => {
  const language = meeting_schedules_parser.languages[CODE];

  it('has language locale data', () => {
    expect(language).toBeTruthy();
  });

  describe('source parsing', () => {
    it('parses text without src', () => {
      const result = extractSourceEnhanced('2. Эрдэнэс хайх нь (10 мин)', CODE);

      expect(result.fulltitle).toBe('2. Эрдэнэс хайх нь');
      expect(result.type).toBe('Эрдэнэс хайх нь');
      expect(result.src).toBeUndefined();
      expect(result.time).toBe(10);
    });

    it('parses text with src', () => {
      const result = extractSourceEnhanced(
        '5. Давтан уулзах (4 мин) АЙЛААР: «Хүмүүсийг хайрла» товхимлын А хавсралтаас аль нэгийг сонгон ярилцана (хшб хичээл 9, дугаар 3).',
        CODE,
      );

      expect(result.fulltitle).toBe('5. Давтан уулзах');
      expect(result.type).toBe('Давтан уулзах');
      expect(result.src).toBe('АЙЛААР: «Хүмүүсийг хайрла» товхимлын А хавсралтаас аль нэгийг сонгон ярилцана (хшб хичээл 9, дугаар 3).');
      expect(result.time).toBe(4);
    });
  });

  describe('MWB date parsing', () => {
    it.each([
      ['1 САРЫН 5–11', 2026, '2026/01/05'],
      ['2 САРЫН 2–8', 2026, '2026/02/02'],
      ['3 САРЫН 2–8', 2026, '2026/03/02'],
      ['4 САРЫН 6–12', 2026, '2026/04/06'],
      ['5 САРЫН 4–10', 2026, '2026/05/04'],
      ['6 САРЫН 1–7', 2026, '2026/06/01'],
      ['7 САРЫН 6–12', 2026, '2026/07/06'],
      ['8 САРЫН 3–9', 2026, '2026/08/03'],
      ['9 САРЫН 7–13', 2026, '2026/09/07'],
      ['10 САРЫН 5–11', 2026, '2026/10/05'],
      ['11 САРЫН 2–8', 2026, '2026/11/02'],
      ['12 САРЫН 7–13', 2026, '2026/12/07'],
    ])('parses normal date > %s', (src, year, expected) => {
      const result = extractMWBDate(src, year, CODE);
      expect(result).toBe(expected);
    });

    it.each([
      ['1-Р САРЫН 8–14', 2026, '2026/01/08'],
      ['6 САРЫН 29—7 САРЫН 5', 2026, '2026/06/29'],
      ['2026 ОНЫ 12 САРЫН 28—2027 ОНЫ 1 САРЫН 3', 2026, '2026/12/28'],
    ])('parses custom date range > %s', (src, year, expected) => {
      const result = extractMWBDate(src, year, CODE);
      expect(result).toBe(expected);
    });

    it('throws an error for unknown month', () => {
      expect(() => extractMWBDate('САРЫН 5–11', 2026, CODE)).toThrowError();
    });
  });

  describe('W date parsing', () => {
    it.each([
      ['2026 оны 1 сарын 5–11-нд судлах өгүүлэл', '2026/01/05'],
      ['2026 оны 2 сарын 2–8-нд судлах өгүүлэл', '2026/02/02'],
      ['2026 оны 3 сарын 2–8-нд судлах өгүүлэл', '2026/03/02'],
      ['2026 оны 4 сарын 6–12-нд судлах өгүүлэл', '2026/04/06'],
      ['2026 оны 5 сарын 4–10-нд судлах өгүүлэл', '2026/05/04'],
      ['2026 оны 6 сарын 1–7-нд судлах өгүүлэл', '2026/06/01'],
      ['2026 оны 7 сарын 6–12-нд судлах өгүүлэл', '2026/07/06'],
      ['2026 оны 8 сарын 3–9-нд судлах өгүүлэл', '2026/08/03'],
      ['2026 оны 9 сарын 7–13-нд судлах өгүүлэл', '2026/09/07'],
      ['2026 оны 10 сарын 5–11-нд судлах өгүүлэл', '2026/10/05'],
      ['2026 оны 11 сарын 2–8-нд судлах өгүүлэл', '2026/11/02'],
      ['2026 оны 12 сарын 7–13-нд судлах өгүүлэл', '2026/12/07'],
    ])('parses normal date range > %s', (src, expected) => {
      const result = extractWTStudyDate(src, CODE);
      expect(result).toBe(expected);
    });

    it.each([
      ['Судлах өгүүлэл 47: 2026 оны 1 сарын 26—2 сарын 1', '2026/01/26'],
      ['2026 оны 12 сарын 28—2027 оны 1 сарын 3-нд судлах өгүүлэл', '2026/12/28'],
    ])('parses custom date range > %s', (src, expected) => {
      const result = extractWTStudyDate(src, CODE);
      expect(result).toBe(expected);
    });
  });
});
