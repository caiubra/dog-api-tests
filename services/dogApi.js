/**
 * Dog API service layer
 * Centralizes all API calls to avoid duplication across test files.
 */

const BASE_URL = 'https://dog.ceo/api';

/**
 * Fetches the full list of all breeds.
 * GET /breeds/list/all
 */
async function getAllBreeds(request) {
  const response = await request.get(`${BASE_URL}/breeds/list/all`);
  return response;
}

/**
 * Fetches all images for a given breed.
 * GET /breed/{breed}/images
 * @param {string} breed - The breed name (e.g. "hound", "labrador")
 */
async function getImagesByBreed(request, breed) {
  const response = await request.get(`${BASE_URL}/breed/${breed}/images`);
  return response;
}

/**
 * Fetches all images for a given sub-breed.
 * GET /breed/{breed}/{subBreed}/images
 */
async function getImagesBySubBreed(request, breed, subBreed) {
  const response = await request.get(`${BASE_URL}/breed/${breed}/${subBreed}/images`);
  return response;
}

/**
 * Fetches a single random dog image.
 * GET /breeds/image/random
 */
async function getRandomImage(request) {
  const response = await request.get(`${BASE_URL}/breeds/image/random`);
  return response;
}

module.exports = {
  getAllBreeds,
  getImagesByBreed,
  getImagesBySubBreed,
  getRandomImage,
};
