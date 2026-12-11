import { test, expect } from '@playwright/test';

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

test.describe('Grupa: posty', () => {
  let wszystkiePosty: Post[];

  test.beforeEach(async ({ request }) => {
    const response = await request.get('/posts');
    expect(response.status()).toBe(200);
    wszystkiePosty = await response.json();
  });

  test('jest 100 postow', () => {
    expect(wszystkiePosty.length).toBe(100);
  });

  test('pierwszy post ma id 1', () => {
    expect(wszystkiePosty[0].id).toBe(1);
  });
});
