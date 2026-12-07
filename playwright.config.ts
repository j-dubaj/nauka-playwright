import { defineConfig } from '@playwright/test';

export default defineConfig({
  // gdzie leżą pliki z testami
  testDir: './tests',

  // wspólny adres — dzięki temu w testach piszemy '/posts/1' zamiast pełnego URL-a
  use: {
    baseURL: 'https://jsonplaceholder.typicode.com',
  },

  // 'list' = wynik w konsoli, 'html' = czytelny raport w przeglądarce
  reporter: [['list'], ['html', { open: 'never' }]],
});
