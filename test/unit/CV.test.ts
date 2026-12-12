import { describe, expect, it } from 'vitest';

import '../../src/node/utils.node.js';
import { extractMWBDate, extractWTStudyDate } from '../../src/common/date_parser.js';
import { extractSourceEnhanced } from '../../src/common/parsing_rules.js';

const CODE = 'CV';

describe(`[${CODE}] rules`, () => {
  const language = meeting_schedules_parser.languages[CODE];

  it('has language locale data', () => {
    expect(language).toBeTruthy();
  });

  describe('source parsing', () => {
    it('parses text without src', () => {
      const result = extractSourceEnhanced('2. Espirituwal nga mga Bahandi (10 min.)', CODE);

      expect(result.fulltitle).toBe('2. Espirituwal nga mga Bahandi');
      expect(result.type).toBe('Espirituwal nga mga Bahandi');
      expect(result.src).toBeUndefined();
      expect(result.time).toBe(10);
    });

    it('parses text with src', () => {
      const result = extractSourceEnhanced(
        '5. Dihang Magbalikduaw (4 min.) PAGPAMALAYBALAY. Hisgoti ang usa ka kamatuoran diha sa apendise A sa brosyur nga Higugmaa ang mga Tawo. (lmd leksiyon 9 punto 3)',
        CODE,
      );

      expect(result.fulltitle).toBe('5. Dihang Magbalikduaw');
      expect(result.type).toBe('Dihang Magbalikduaw');
      expect(result.src).toBe('PAGPAMALAYBALAY. Hisgoti ang usa ka kamatuoran diha sa apendise A sa brosyur nga Higugmaa ang mga Tawo. (lmd leksiyon 9 punto 3)');
      expect(result.time).toBe(4);
    });
  });

  describe('MWB date parsing', () => {
    it.each([
      ['ENERO 5-11', 2026, '2026/01/05'],
      ['PEBRERO 2-8', 2026, '2026/02/02'],
      ['MARSO 2-8', 2026, '2026/03/02'],
      ['ABRIL 6-12', 2026, '2026/04/06'],
      ['MAYO 4-10', 2026, '2026/05/04'],
      ['HUNYO 1-7', 2026, '2026/06/01'],
      ['HULYO 6-12', 2026, '2026/07/06'],
      ['AGOSTO 3-9', 2026, '2026/08/03'],
      ['SEPTIYEMBRE 7-13', 2026, '2026/09/07'],
      ['OKTUBRE 5-11', 2026, '2026/10/05'],
      ['NOBYEMBRE 2-8', 2026, '2026/11/02'],
      ['DISYEMBRE 7-13', 2026, '2026/12/07'],
    ])('parses normal date > %s', (src, year, expected) => {
      const result = extractMWBDate(src, year, CODE);
      expect(result).toBe(expected);
    });

    it.each([
      ['HUNYO 29–HULYO 5', 2026, '2026/06/29'],
      ['DISYEMBRE 28, 2026–ENERO 3, 2027', 2026, '2026/12/28'],
    ])('parses custom date range > %s', (src, year, expected) => {
      const result = extractMWBDate(src, year, CODE);
      expect(result).toBe(expected);
    });

    it('throws an error for unknown month', () => {
      expect(() => extractMWBDate('ENRO 5-11', 2026, CODE)).toThrowError();
    });
  });

  describe('W date parsing', () => {
    it.each([
      ['Tun-anang artikulo para sa Enero 5-11, 2026', '2026/01/05'],
      ['Tun-anang artikulo para sa Pebrero 2-8, 2026', '2026/02/02'],
      ['Tun-anang artikulo para sa Marso 2-8, 2026', '2026/03/02'],
      ['Tun-anang artikulo para sa Abril 6-12, 2026', '2026/04/06'],
      ['Tun-anang artikulo para sa Mayo 4-10, 2026', '2026/05/04'],
      ['Tun-anang artikulo para sa Hunyo 1-7, 2026', '2026/06/01'],
      ['Tun-anang artikulo para sa Hulyo 6-12, 2026', '2026/07/06'],
      ['Tun-anang artikulo para sa Agosto 3-9, 2026', '2026/08/03'],
      ['Tun-anang artikulo para sa Septiyembre 7-13, 2026', '2026/09/07'],
      ['Tun-anang artikulo para sa Oktubre 5-11, 2026', '2026/10/05'],
      ['Tun-anang artikulo para sa Nobyembre 2-8, 2026', '2026/11/02'],
      ['Tun-anang artikulo para sa Disyembre 7-13, 2026', '2026/12/07'],
    ])('parses normal date range > %s', (src, expected) => {
      const result = extractWTStudyDate(src, CODE);
      expect(result).toBe(expected);
    });

    it.each([
      ['Tun-anang Artikulo 47: Enero 26, 2026–Pebrero 1, 2026', '2026/01/26'],
      ['Tun-anang artikulo para sa Marso 30, 2026–Abril 5, 2026', '2026/03/30'],
    ])('parses custom date range > %s', (src, expected) => {
      const result = extractWTStudyDate(src, CODE);
      expect(result).toBe(expected);
    });
  });
});
