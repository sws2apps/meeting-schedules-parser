import { describe, expect, it } from 'vitest';

import '../../src/node/utils.node.js';
import { extractMWBDate, extractWTStudyDate } from '../../src/common/date_parser.js';
import { extractSongNumber, extractSourceEnhanced } from '../../src/common/parsing_rules.js';

const CODE = 'NP';

describe(`[${CODE}] rules`, () => {
  const language = meeting_schedules_parser.languages[CODE];

  it('has language locale data', () => {
    expect(language).toBeTruthy();
  });

  describe('source parsing', () => {
    it('parses text without src', () => {
      const result = extractSourceEnhanced('२. बहुमूल्य रत्न (१० मि.)', CODE);

      expect(result.fulltitle).toBe('2. बहुमूल्य रत्न');
      expect(result.type).toBe('बहुमूल्य रत्न');
      expect(result.src).toBeUndefined();
      expect(result.time).toBe(10);
    });

    it('parses text with src', () => {
      const result = extractSourceEnhanced(
        '५. फेरि भेट्‌नुहोस्‌ (४ मि.) घरघरको साक्षीकार्य। प्रेम गर्नुहोस्‌ पुस्तिकाको अतिरिक्‍त लेख क-मा भएको कुनै एउटा बाइबल सत्य बताउनुहोस्‌। (lmd पाठ 9 बुँदा 3)',
        CODE,
      );

      expect(result.fulltitle).toBe('5. फेरि भेट्‌नुहोस्‌');
      expect(result.type).toBe('फेरि भेट्‌नुहोस्‌');
      expect(result.src).toBe('घरघरको साक्षीकार्य। प्रेम गर्नुहोस्‌ पुस्तिकाको अतिरिक्‍त लेख क-मा भएको कुनै एउटा बाइबल सत्य बताउनुहोस्‌। (lmd पाठ 9 बुँदा 3)');
      expect(result.time).toBe(4);
    });
  });

  it('reads song numbers in Devanagari digits', () => {
    expect(extractSongNumber('गीत १३२ र प्रार्थना')).toBe(132);
  });

  describe('MWB date parsing', () => {
    it.each([
      ['जनवरी ५-११', 2026, '2026/01/05'],
      ['फेब्रुअरी २-८', 2026, '2026/02/02'],
      ['मार्च २-८', 2026, '2026/03/02'],
      ['अप्रिल ६-१२', 2026, '2026/04/06'],
      ['मे ४-१०', 2026, '2026/05/04'],
      ['जून १-७', 2026, '2026/06/01'],
      ['जुलाई ६-१२', 2026, '2026/07/06'],
      ['अगस्त ३-९', 2026, '2026/08/03'],
      ['सेप्टेम्बर ७-१३', 2026, '2026/09/07'],
      ['अक्टोबर ५-११', 2026, '2026/10/05'],
      ['नोभेम्बर २-८', 2026, '2026/11/02'],
      ['डिसेम्बर ७-१३', 2026, '2026/12/07'],
    ])('parses normal date > %s', (src, year, expected) => {
      const result = extractMWBDate(src, year, CODE);
      expect(result).toBe(expected);
    });

    it.each([
      ['अप्रिल २७–मे ३', 2026, '2026/04/27'],
      ['डिसेम्बर २८, २०२६–जनवरी ३, २०२७', 2026, '2026/12/28'],
    ])('parses custom date range > %s', (src, year, expected) => {
      const result = extractMWBDate(src, year, CODE);
      expect(result).toBe(expected);
    });

    it('throws an error for unknown month', () => {
      expect(() => extractMWBDate('जनवरि ५-११', 2026, CODE)).toThrowError();
    });
  });

  describe('W date parsing', () => {
    it.each([
      ['जनवरी ५-११, २०२६ को अध्ययन लेख', '2026/01/05'],
      ['फेब्रुअरी २-८, २०२६ को अध्ययन लेख', '2026/02/02'],
      ['मार्च २-८, २०२६ को अध्ययन लेख', '2026/03/02'],
      ['अप्रिल ६-१२, २०२६ को अध्ययन लेख', '2026/04/06'],
      ['मे ४-१०, २०२६ को अध्ययन लेख', '2026/05/04'],
      ['जून १-७, २०२६ को अध्ययन लेख', '2026/06/01'],
      ['जुलाई ६-१२, २०२६ को अध्ययन लेख', '2026/07/06'],
      ['अगस्त ३-९, २०२६ को अध्ययन लेख', '2026/08/03'],
      ['सेप्टेम्बर ७-१३, २०२६ को अध्ययन लेख', '2026/09/07'],
      ['अक्टोबर ५-११, २०२६ को अध्ययन लेख', '2026/10/05'],
      ['नोभेम्बर २-८, २०२६ को अध्ययन लेख', '2026/11/02'],
      ['डिसेम्बर ७-१३, २०२६ को अध्ययन लेख', '2026/12/07'],
    ])('parses normal date range > %s', (src, expected) => {
      const result = extractWTStudyDate(src, CODE);
      expect(result).toBe(expected);
    });

    it.each([
      ['अध्ययन लेख ४७: जनवरी २६, २०२६–फेब्रुअरी १, २०२६', '2026/01/26'],
      ['नोभेम्बर ३०, २०२६—डिसेम्बर ६, २०२६ को अध्ययन लेख', '2026/11/30'],
    ])('parses custom date range > %s', (src, expected) => {
      const result = extractWTStudyDate(src, CODE);
      expect(result).toBe(expected);
    });
  });
});
