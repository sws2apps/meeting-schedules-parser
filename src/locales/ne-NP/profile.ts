import { LanguageProfileConfig } from '../../types/index.js';

// Language profile override for ne-NP.

const mwbDatePatternOptions = [String.raw`(?<month>[\p{L}\p{M}]+) (?<day>\d{1,2})`];

const wDatePatternOptions = [
  String.raw`(?<month>[\p{L}\p{M}]+) (?<day>\d{1,2})[-–—]\d{1,2}, (?<year>\d{4})`,
  String.raw`(?<month>[\p{L}\p{M}]+) (?<day>\d{1,2}), (?<year>\d{4})`,
];

const sourcePatternOptions = [String.raw`(.+?)(?:: )?[（(](\d+)\s*(?:{{VARIATIONS}})[）)](?: : | |. )?(.+?)?$`];

const profile: LanguageProfileConfig = {
  direction: 'ltr',
  mwbDatePatterns: mwbDatePatternOptions.map((option) => new RegExp(option, 'giu')),
  wDatePatterns: wDatePatternOptions.map((option) => new RegExp(option, 'giu')),
  sourcePatternOptions,
  normalizers: ['stripBidiControls', 'normalizeDevanagariDigits'],
};

export default profile;
