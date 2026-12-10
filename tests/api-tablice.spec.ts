import { test, expect } from '@playwright/test';

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};


test('tylko posty użytkownika 1', async ({ request }) => {
    const response = await request.get('/posts');

    expect(response.status()).toBe(200);

    const body: Post[] = await response.json();

    const postyUser1 = body.filter((post) => post.userId === 1);

    expect(postyUser1.length).toBe(10);
});

test('same tytuły postów', async ({ request }) => {
    const response = await request.get('/posts');

    const body: Post[] = await response.json();

    const tytuły = body.map((post) => post.title);

    expect(tytuły.length).toBe(100);
    expect(tytuły[0]).toBe('sunt aut facere repellat provident occaecati excepturi optio reprehenderit');   
})

test('znajdź post o id 42', async ({ request }) => {
    const response = await request.get('/posts');

    const body: Post[] = await response.json();

    const post42 = body.find((post) => post.id === 42);

    expect(post42).toBeDefined();
    expect(post42?.userId).toBe(5);
    expect(post42?.title).toBe('commodi ullam sint et excepturi error explicabo praesentium voluptas');
})

test('przechwycenie bledu dziala', async () => {
    let wynik = 'nie udalo sie';

    try {
        JSON.parse('to nie jest JSON');
        wynik = 'udalo sie';
    } catch (blad) {
        wynik = 'blad przechwycony';
    }

    expect(wynik).toBe('blad przechwycony');
});