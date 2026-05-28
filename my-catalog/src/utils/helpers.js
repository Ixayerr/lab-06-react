// utils/helpers.js

// Фільтрація та сортування ігор
export function filterAndSort(items, searchQuery, sortBy) {
  let result = [...items];

  // Пошук за назвою
  if (searchQuery.trim()) {
    result = result.filter(item =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Сортування
  switch (sortBy) {
    case 'rating-desc':
      result.sort((a, b) => b.rating - a.rating);
      break;
    case 'rating-asc':
      result.sort((a, b) => a.rating - b.rating);
      break;
    case 'title-asc':
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'title-desc':
      result.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case 'year-desc':
      result.sort((a, b) => (b.year || 0) - (a.year || 0));
      break;
    default:
      break;
  }

  return result;
}

// Генерація унікального id
export function generateId() {
  return Date.now() + Math.random().toString(36).slice(2);
}

// Зірки для рейтингу
export function starsFromRating(rating) {
  const stars = Math.round(rating);
  return '★'.repeat(stars) + '☆'.repeat(5 - stars);
}
