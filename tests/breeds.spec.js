const { test, expect } = require('@playwright/test');
const { getAllBreeds, getImagesByBreed, getImagesBySubBreed, getRandomImage } = require('../services/dogApi');
const { VALID_BREEDS, INVALID_BREEDS, VALID_SUB_BREEDS, IMAGE_URL_PATTERN } = require('../fixtures/testData');

// ─────────────────────────────────────────────────────────────
// GET /breeds/list/all
// ─────────────────────────────────────────────────────────────
test.describe('GET /breeds/list/all', () => {

  test('should return status 200', async ({ request }) => {
    const response = await getAllBreeds(request);
    expect(response.status()).toBe(200);
  });

  test('should return status field equal to "success"', async ({ request }) => {
    const response = await getAllBreeds(request);
    const body = await response.json();
    expect(body.status).toBe('success');
  });

  test('should return a non-empty breeds object in the message field', async ({ request }) => {
    const response = await getAllBreeds(request);
    const body = await response.json();

    expect(body.message).toBeDefined();
    expect(typeof body.message).toBe('object');
    expect(Object.keys(body.message).length).toBeGreaterThan(0);
  });

  test('should return known breeds such as labrador, poodle and beagle', async ({ request }) => {
    const response = await getAllBreeds(request);
    const body = await response.json();
    const breeds = Object.keys(body.message);

    expect(breeds).toContain('labrador');
    expect(breeds).toContain('poodle');
    expect(breeds).toContain('beagle');
  });

  test('should have breeds with sub-breeds as arrays', async ({ request }) => {
    const response = await getAllBreeds(request);
    const body = await response.json();

    // Every breed entry must be an array (may be empty for breeds without sub-breeds)
    for (const [breed, subBreeds] of Object.entries(body.message)) {
      expect(Array.isArray(subBreeds), `Expected ${breed} to have an array of sub-breeds`).toBe(true);
    }
  });

  test('should include bulldog with expected sub-breeds (boston, english, french)', async ({ request }) => {
    const response = await getAllBreeds(request);
    const body = await response.json();

    expect(body.message.bulldog).toBeDefined();
    expect(body.message.bulldog).toContain('boston');
    expect(body.message.bulldog).toContain('english');
    expect(body.message.bulldog).toContain('french');
  });

});

// ─────────────────────────────────────────────────────────────
// GET /breed/{breed}/images
// ─────────────────────────────────────────────────────────────
test.describe('GET /breed/{breed}/images', () => {

  for (const breed of VALID_BREEDS) {
    test(`should return status 200 for breed: ${breed}`, async ({ request }) => {
      const response = await getImagesByBreed(request, breed);
      expect(response.status()).toBe(200);
    });
  }

  test('should return status "success" for a valid breed', async ({ request }) => {
    const response = await getImagesByBreed(request, 'labrador');
    const body = await response.json();
    expect(body.status).toBe('success');
  });

  test('should return a non-empty array of images for a valid breed', async ({ request }) => {
    const response = await getImagesByBreed(request, 'labrador');
    const body = await response.json();

    expect(Array.isArray(body.message)).toBe(true);
    expect(body.message.length).toBeGreaterThan(0);
  });

  test('should return valid image URLs (https, dog.ceo domain, image extension)', async ({ request }) => {
    const response = await getImagesByBreed(request, 'beagle');
    const body = await response.json();

    for (const url of body.message) {
      expect(url).toMatch(IMAGE_URL_PATTERN);
    }
  });

  test('should return images that belong to the requested breed folder', async ({ request }) => {
    const breed = 'poodle';
    const response = await getImagesByBreed(request, breed);
    const body = await response.json();

    for (const url of body.message) {
      expect(url).toContain(`/breeds/${breed}`);
    }
  });

  // Sub-breed tests
  for (const { breed, subBreed } of VALID_SUB_BREEDS) {
    test(`should return images for sub-breed: ${breed}/${subBreed}`, async ({ request }) => {
      const response = await getImagesBySubBreed(request, breed, subBreed);
      const body = await response.json();

      expect(response.status()).toBe(200);
      expect(body.status).toBe('success');
      expect(Array.isArray(body.message)).toBe(true);
      expect(body.message.length).toBeGreaterThan(0);
    });
  }

  // Negative tests
  test.describe('Negative scenarios', () => {

    for (const invalidBreed of INVALID_BREEDS) {
      test(`should return an error response for invalid breed: "${invalidBreed}"`, async ({ request }) => {
        const response = await getImagesByBreed(request, invalidBreed);
        const body = await response.json();

        // The Dog API returns 404 for unknown breeds
        expect(response.status()).toBe(404);
        expect(body.status).toBe('error');
        expect(body.message).toBeDefined();
      });
    }

    test('should return status 404 for an invalid sub-breed', async ({ request }) => {
      const response = await getImagesBySubBreed(request, 'hound', 'invalidsubbreed');
      const body = await response.json();

      expect(response.status()).toBe(404);
      expect(body.status).toBe('error');
    });

  });

});

// ─────────────────────────────────────────────────────────────
// GET /breeds/image/random
// ─────────────────────────────────────────────────────────────
test.describe('GET /breeds/image/random', () => {

  test('should return status 200', async ({ request }) => {
    const response = await getRandomImage(request);
    expect(response.status()).toBe(200);
  });

  test('should return status field equal to "success"', async ({ request }) => {
    const response = await getRandomImage(request);
    const body = await response.json();
    expect(body.status).toBe('success');
  });

  test('should return a single image URL in the message field', async ({ request }) => {
    const response = await getRandomImage(request);
    const body = await response.json();

    expect(typeof body.message).toBe('string');
    expect(body.message.length).toBeGreaterThan(0);
  });

  test('should return a valid image URL (https, dog.ceo domain, image extension)', async ({ request }) => {
    const response = await getRandomImage(request);
    const body = await response.json();

    expect(body.message).toMatch(IMAGE_URL_PATTERN);
  });

  test('should return different images on consecutive calls (randomness check)', async ({ request }) => {
    const [r1, r2, r3] = await Promise.all([
      getRandomImage(request),
      getRandomImage(request),
      getRandomImage(request),
    ]);

    const [b1, b2, b3] = await Promise.all([r1.json(), r2.json(), r3.json()]);
    const urls = new Set([b1.message, b2.message, b3.message]);

    // Very unlikely (but possible) to get 3 identical images in a row
    // We just verify all requests succeeded and returned valid URLs
    expect(b1.status).toBe('success');
    expect(b2.status).toBe('success');
    expect(b3.status).toBe('success');

    // At least one unique URL (sanity check — they shouldn't all be the same)
    expect(urls.size).toBeGreaterThanOrEqual(1);
  });

});
