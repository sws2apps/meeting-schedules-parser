import { describe, expect, it } from 'vitest';

import '../../src/node/utils.node.js';
import { extractMWBDate, extractWTStudyDate } from '../../src/common/date_parser.js';
import { extractSourceEnhanced } from '../../src/common/parsing_rules.js';

const CODE = 'REA';

describe(`[${CODE}] rules`, () => {
  const language = meeting_schedules_parser.languages[CODE];

  it('has language locale data', () => {
    expect(language).toBeTruthy();
  });

  describe('source parsing', () => {
    it('parses text without src', () => {
      const result = extractSourceEnhanced('2. Հոգևոր գանձեր (10 ր)', CODE);

      expect(result.fulltitle).toBe('2. Հոգևոր գանձեր');
      expect(result.type).toBe('Հոգևոր գանձեր');
      expect(result.src).toBeUndefined();
      expect(result.time).toBe(10);
    });

    it('parses text with src', () => {
      const result = extractSourceEnhanced(
        '5. Զարգացրու հետաքրքրությունը (4 ր) ՏՆԵՏՈՒՆ։ «Սիրիր մարդկանց» գրքույկի հավելված Ա-ից ընտրիր մի թեմա և խոսիր այդ մասին (lmd, դաս 9, կետ 3)։',
        CODE,
      );

      expect(result.fulltitle).toBe('5. Զարգացրու հետաքրքրությունը');
      expect(result.type).toBe('Զարգացրու հետաքրքրությունը');
      expect(result.src).toBe('ՏՆԵՏՈՒՆ։ «Սիրիր մարդկանց» գրքույկի հավելված Ա-ից ընտրիր մի թեմա և խոսիր այդ մասին (lmd, դաս 9, կետ 3)։');
      expect(result.time).toBe(4);
    });
  });

  describe('MWB date parsing', () => {
    it.each([
      ['ՀՈՒՆՎԱՐԻ 5-11', 2026, '2026/01/05'],
      ['ՓԵՏՐՎԱՐԻ 2-8', 2026, '2026/02/02'],
      ['ՄԱՐՏԻ 2-8', 2026, '2026/03/02'],
      ['ԱՊՐԻԼԻ 6-12', 2026, '2026/04/06'],
      ['ՄԱՅԻՍԻ 4-10', 2026, '2026/05/04'],
      ['ՀՈՒՆԻՍԻ 1-7', 2026, '2026/06/01'],
      ['ՀՈՒԼԻՍԻ 6-12', 2026, '2026/07/06'],
      ['ՕԳՈՍՏՈՍԻ 3-9', 2026, '2026/08/03'],
      ['ՍԵՊՏԵՄԲԵՐԻ 7-13', 2026, '2026/09/07'],
      ['ՀՈԿՏԵՄԲԵՐԻ 5-11', 2026, '2026/10/05'],
      ['ՆՈՅԵՄԲԵՐԻ 2-8', 2026, '2026/11/02'],
      ['ԴԵԿՏԵՄԲԵՐԻ 7-13', 2026, '2026/12/07'],
    ])('parses normal date > %s', (src, year, expected) => {
      const result = extractMWBDate(src, year, CODE);
      expect(result).toBe(expected);
    });

    it.each([
      ['ՀՈՒՆԻՍԻ 29-ՀՈՒԼԻՍԻ 5', 2026, '2026/06/29'],
      ['ԱՊՐԻԼԻ 27–ՄԱՅԻՍԻ 3', 2026, '2026/04/27'],
    ])('parses custom date range > %s', (src, year, expected) => {
      const result = extractMWBDate(src, year, CODE);
      expect(result).toBe(expected);
    });

    it('throws an error for unknown month', () => {
      expect(() => extractMWBDate('ՀՈՒՆԱՐԻ 5-11', 2026, CODE)).toThrowError();
    });
  });

  describe('W date parsing', () => {
    it.each([
      ['Ուսումնասիրության հոդված (հունվարի 5-11, 2026)', '2026/01/05'],
      ['Ուսումնասիրության հոդված (փետրվարի 2-8, 2026)', '2026/02/02'],
      ['Ուսումնասիրության հոդված (մարտի 2-8, 2026)', '2026/03/02'],
      ['Ուսումնասիրության հոդված (ապրիլի 6-12, 2026)', '2026/04/06'],
      ['Ուսումնասիրության հոդված (մայիսի 4-10, 2026)', '2026/05/04'],
      ['Ուսումնասիրության հոդված (հունիսի 1-7, 2026)', '2026/06/01'],
      ['Ուսումնասիրության հոդված (հուլիսի 6-12, 2026)', '2026/07/06'],
      ['Ուսումնասիրության հոդված (օգոստոսի 3-9, 2026)', '2026/08/03'],
      ['Ուսումնասիրության հոդված (սեպտեմբերի 7-13, 2026)', '2026/09/07'],
      ['Ուսումնասիրության հոդված (հոկտեմբերի 5-11, 2026)', '2026/10/05'],
      ['Ուսումնասիրության հոդված (նոյեմբերի 2-8, 2026)', '2026/11/02'],
      ['Ուսումնասիրության հոդված (դեկտեմբերի 7-13, 2026)', '2026/12/07'],
    ])('parses normal date range > %s', (src, expected) => {
      const result = extractWTStudyDate(src, CODE);
      expect(result).toBe(expected);
    });

    it.each([
      ['Ուսումնասիրության հոդված 47 (հունվարի 26, 2026-փետվարի 1, 2026)', '2026/01/26'],
      ['Ուսումնասիրության հոդված (մարտի 30, 2026-ապրիլի 5, 2026)', '2026/03/30'],
    ])('parses custom date range > %s', (src, expected) => {
      const result = extractWTStudyDate(src, CODE);
      expect(result).toBe(expected);
    });
  });
});
