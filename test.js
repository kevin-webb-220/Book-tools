'use strict';

const assert = require('node:assert/strict');
const { bookStats } = require('./index.js');

assert.deepEqual(bookStats(''), {
  words: 0, characters: 0, paragraphs: 0, readingMinutes: 0
});
assert.deepEqual(bookStats('Hello, reader!'), {
  words: 2, characters: 14, paragraphs: 1, readingMinutes: 1
});
assert.equal(bookStats(' \n\t ').paragraphs, 0);
assert.equal(bookStats('One\nline.\n\nTwo.').paragraphs, 2);
assert.equal(bookStats('One\r\n \r\nTwo.').paragraphs, 2);
assert.equal(bookStats('Café isn’t empty; chapter 12.').words, 5);
assert.equal(bookStats('a-b don\'t').words, 3);

// Combining marks belong to a word, but cannot start one.
assert.equal(bookStats('re\u0301sume\u0301').words, 1);
assert.equal(bookStats("cafe\u0301's").words, 1);
assert.equal(bookStats('cafe\u0301’s').words, 1);
assert.equal(bookStats('\u0301\u0308').words, 0);
assert.deepEqual(bookStats('cafe\u0301'), {
  words: 1, characters: 5, paragraphs: 1, readingMinutes: 1
});

assert.equal(bookStats('📚').characters, 1);
assert.equal(bookStats('...').words, 0);
assert.equal(bookStats('one two three', 2).readingMinutes, 2);
assert.equal(bookStats('word '.repeat(250)).readingMinutes, 1);
assert.equal(bookStats('word '.repeat(251)).readingMinutes, 2);
assert.throws(() => bookStats(null), TypeError);
for (const rate of [0, -1, Infinity, NaN, '250']) {
  assert.throws(() => bookStats('Hello', rate), RangeError);
}

console.log('All tests passed.');
