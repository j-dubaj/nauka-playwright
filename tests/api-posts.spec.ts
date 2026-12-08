import { test, expect, request } from '@playwright/test';

// TEST 1 — pozytywny: pytamy o post, który istnieje
// Odpowiednik w Postmanie: GET https://jsonplaceholder.typicode.com/posts/1
test('GET /posts/1 zwraca 200 i post z tytułem', async ({ request }) => {
  const response = await request.get('/posts/1');

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.id).toBe(1);
  expect(body.title.length).toBeGreaterThan(0);
});

// TEST 2 — negatywny: pytamy o post, którego nie ma
// Odpowiednik w Postmanie: GET https://jsonplaceholder.typicode.com/posts/999999
test('GET /posts/999999 zwraca 404', async ({ request }) => {
  const response = await request.get('/posts/999999');

  expect(response.status()).toBe(404);
});

// TEST 3 — zapis: wysyłamy nowy post
// Odpowiednik w Postmanie: POST https://jsonplaceholder.typicode.com/posts + body JSON
test('POST /posts tworzy post i zwraca 201', async ({ request }) => {
  const response = await request.post('/posts', {
    data: {
      title: 'Moj pierwszy test',
      body: 'napisany w Playwrighcie',
      userId: 1,
    },
  });

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.title).toBe('Moj pierwszy test');
  expect(body.userId).toBe(1);
});
test('GET /users/1 zwraca 200 i dane uzytkownika', async ({ request }) => {
  const response = await request.get('/users/1');

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.id).toBe(1);
  expect(body.name.length).toBeGreaterThan(0);
  expect(body.email).toContain('@');
})
test('GET /posts zwraca 100 postow, suma userId = 550', async ({ request }) => {
  const response = await request.get('/posts');

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.length).toBe(100);
  expect(sumaUserId(body)).toBe(550);
});
function suma(a: number, b: number): number {
  return a + b;
}

test('funkcja suma dziala', async () => {
  expect(suma(2, 3)).toBe(5);
});

function sumaUserId(posty: any []): number {
  let suma = 0;

  for (const post of posty) {
    suma = suma + post.userId;
  }

  return suma;
}