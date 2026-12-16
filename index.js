'use strict';

const fs = require('node:fs');

function bookStats(text, wordsPerMinute = 250) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  if (!Number.isFinite(wordsPerMinute) || wordsPerMinute <= 0) {
    throw new RangeError('wordsPerMinute must be positive and finite');
  }

  const words = (text.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*(?:['’][\p{L}\p{N}][\p{L}\p{N}\p{M}]*)*/gu) || []).length;
  const trimmed = text.trim();
  return {
    words,
    characters: Array.from(text).length,
    paragraphs: trimmed ? trimmed.split(/\r?\n\s*\r?\n/).length : 0,
    readingMinutes: Math.ceil(words / wordsPerMinute)
  };
}

module.exports = { bookStats };

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length !== 1) {
    console.error('Usage: node index.js <text-file>');
    process.exitCode = 1;
  } else {
    try {
      const text = fs.readFileSync(args[0], 'utf8');
      console.log(JSON.stringify(bookStats(text), null, 2));
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  }
}
