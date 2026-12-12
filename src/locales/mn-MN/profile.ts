import { LanguageProfileConfig } from '../../types/index.js';

// Language profile override for mn-MN.

const mwbDatePatternOptions = [String.raw`(?<month>\d{1,2})(?:-Р)? САРЫН (?<day>\d{1,2})`];

const wDatePatternOptions = [String.raw`(?<year>\d{4}) оны (?<month>\d{1,2}) сарын (?<day>\d{1,2})`];

const sourcePatternOptions = [String.raw`(.+?)(?:: )?[（(](\d+)\s*(?:{{VARIATIONS}})[）)](?: : | |. )?(.+?)?$`];

const profile: LanguageProfileConfig = {
  direction: 'ltr',
  mwbDatePatterns: mwbDatePatternOptions.map((option) => new RegExp(option, 'giu')),
  wDatePatterns: wDatePatternOptions.map((option) => new RegExp(option, 'giu')),
  sourcePatternOptions,
  normalizers: ['stripBidiControls'],
};

export default profile;
