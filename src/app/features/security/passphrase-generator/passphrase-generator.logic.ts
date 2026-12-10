import {
  calculateEntropyBits,
  classifyEntropyStrength,
  getSecureRandomInt,
  StrengthLevel,
} from '../../../infrastructure/security/csprng';

export interface PassphraseOptions {
  readonly wordCount: number;
  readonly separator: string;
  readonly capitalize: boolean;
  readonly includeNumber: boolean;
  readonly count: number;
}

export interface PassphraseBatchResult {
  readonly passphrases: readonly string[];
  readonly entropyBits: number;
  readonly strengthLabel: StrengthLevel;
  readonly strengthTone: 'error' | 'warning' | 'info' | 'success';
  readonly wordlistSize: number;
}

// 256 distinct, unambiguous, easy-to-type words (exact 8.0 bits of entropy per word)
export const PASSPHRASE_WORDLIST: readonly string[] = [
  'acorn', 'alder', 'amber', 'anchor', 'anvil', 'apple', 'apron', 'arbor',
  'arrow', 'aspen', 'atlas', 'attic', 'audio', 'avian', 'azure', 'badge',
  'baker', 'banjo', 'baron', 'basil', 'basin', 'beach', 'bezel', 'birch',
  'bison', 'blade', 'blaze', 'bloom', 'board', 'bonus', 'cabin', 'cable',
  'cacao', 'cache', 'cairn', 'camel', 'canal', 'canoe', 'caper', 'cargo',
  'carol', 'cedar', 'cello', 'chalk', 'charm', 'chess', 'chime', 'cider',
  'cigar', 'civic', 'clamp', 'cliff', 'cloak', 'clock', 'cloud', 'clove',
  'coach', 'coast', 'cobra', 'comet', 'coral', 'crane', 'crate', 'creek',
  'crest', 'crisp', 'crown', 'cubic', 'cumin', 'cypress', 'daisy', 'delta',
  'denim', 'depot', 'derby', 'digit', 'diner', 'diver', 'dodge', 'donut',
  'draft', 'drape', 'drift', 'drill', 'drone', 'druid', 'dunes', 'eagle',
  'earth', 'easel', 'ebony', 'edger', 'elder', 'ember', 'entry', 'epoch',
  'equal', 'equip', 'fable', 'facet', 'falcon', 'feast', 'ferry', 'fiber',
  'field', 'finch', 'fjord', 'flame', 'flask', 'flint', 'flora', 'flute',
  'focus', 'forge', 'folio', 'frost', 'fungi', 'gamma', 'gauge', 'gecko',
  'giant', 'glade', 'gleam', 'glide', 'globe', 'glyph', 'grain', 'grape',
  'graph', 'grove', 'guard', 'guide', 'guild', 'habit', 'harbor', 'hazel',
  'hearth', 'helix', 'heron', 'hinge', 'hippo', 'honey', 'horizon', 'hound',
  'humid', 'hydra', 'icicle', 'ideal', 'igloo', 'image', 'index', 'indigo',
  'inlet', 'input', 'ionic', 'ivory', 'jargon', 'jasper', 'jaunt', 'joker',
  'jolly', 'joust', 'jumbo', 'junco', 'karma', 'kayak', 'kebab', 'kelp',
  'kettle', 'khakis', 'kiosk', 'koala', 'krill', 'label', 'lance', 'larch',
  'laser', 'latch', 'latte', 'laurel', 'ledge', 'lemon', 'lemur', 'lever',
  'lilac', 'linen', 'llama', 'lobby', 'lodge', 'logic', 'lotus', 'lunar',
  'lyric', 'macro', 'magic', 'mango', 'manor', 'maple', 'march', 'marsh',
  'mason', 'matrix', 'meadow', 'medal', 'melon', 'merit', 'metal', 'metro',
  'micro', 'mirth', 'mocha', 'modal', 'molar', 'moose', 'moral', 'mossy',
  'motif', 'motor', 'mound', 'mount', 'mural', 'music', 'nacho', 'nadir',
  'naval', 'nectar', 'nexus', 'noble', 'nomad', 'north', 'novel', 'nylon',
  'oasis', 'ocean', 'ochre', 'olive', 'omega', 'onion', 'onyx', 'opera',
  'optic', 'orbit', 'orchid', 'organ', 'otter', 'outer', 'oxide', 'ozone',
  'panda', 'panel', 'paper', 'peach', 'pearl', 'pedal', 'piano', 'prism',
];

function formatWord(word: string, capitalize: boolean): string {
  if (!capitalize || word.length === 0) return word;
  return word[0].toUpperCase() + word.slice(1);
}

export function generatePassphrases(options: PassphraseOptions): PassphraseBatchResult {
  const wordCount = Math.max(3, Math.min(12, Math.floor(options.wordCount)));
  const count = Math.max(1, Math.min(20, Math.floor(options.count)));
  const wordlistSize = PASSPHRASE_WORDLIST.length;

  const passphrases: string[] = [];
  for (let i = 0; i < count; i++) {
    const words: string[] = [];
    for (let w = 0; w < wordCount; w++) {
      const picked = PASSPHRASE_WORDLIST[getSecureRandomInt(wordlistSize)];
      words.push(formatWord(picked, options.capitalize));
    }
    if (options.includeNumber) {
      words.push(String(getSecureRandomInt(900) + 100));
    }
    passphrases.push(words.join(options.separator));
  }

  const extraBits = options.includeNumber ? Math.log2(900) : 0;
  const entropyBits =
    Math.round((calculateEntropyBits(wordCount, wordlistSize) + extraBits) * 10) / 10;
  const strength = classifyEntropyStrength(entropyBits);

  return {
    passphrases,
    entropyBits,
    strengthLabel: strength.label,
    strengthTone: strength.tone,
    wordlistSize,
  };
}
