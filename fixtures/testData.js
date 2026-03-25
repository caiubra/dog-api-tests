/**
 * Test data / fixtures used across test suites.
 */

const VALID_BREEDS = ['hound', 'labrador', 'poodle', 'beagle'];

const INVALID_BREEDS = ['invalidbreed', 'notadog', '12345', 'xyz-unknown'];

const VALID_SUB_BREEDS = [
  { breed: 'hound', subBreed: 'afghan' },
  { breed: 'bulldog', subBreed: 'french' },
  { breed: 'retriever', subBreed: 'golden' },
];

const IMAGE_URL_PATTERN = /^https:\/\/images\.dog\.ceo\/breeds\/.+\.(jpg|jpeg|png|gif)$/i;

module.exports = {
  VALID_BREEDS,
  INVALID_BREEDS,
  VALID_SUB_BREEDS,
  IMAGE_URL_PATTERN,
};
