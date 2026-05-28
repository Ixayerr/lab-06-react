// services/api.js
// Використовуємо RAWG API для ігор
// Безкоштовний ключ — реєструйся на rawg.io
const API_KEY = 'YOUR_RAWG_API_KEY';
const BASE_URL = 'https://api.rawg.io/api';

// Якщо немає ключа — використовуємо запасні дані
export async function fetchGames(signal) {
  const response = await fetch(
    `${BASE_URL}/games?key=${API_KEY}&page_size=20&ordering=-rating`,
    { signal }
  );
  if (!response.ok) throw new Error(`Помилка HTTP: ${response.status}`);
  const data = await response.json();
  return data.results.map(game => ({
    id: game.id,
    title: game.name,
    image: game.background_image || 'https://via.placeholder.com/300x200?text=No+Image',
    rating: game.rating,
    genre: game.genres?.[0]?.name || 'Невідомо',
    year: game.released ? new Date(game.released).getFullYear() : null,
    description: `Рейтинг: ${game.rating}/5 | Платформи: ${game.platforms?.slice(0, 2).map(p => p.platform.name).join(', ') || 'Невідомо'}`,
  }));
}
