// components/App.jsx
import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import Filter from './Filter.jsx';
import ItemList from './ItemList.jsx';
import AddItemForm from './AddItemForm.jsx';
import Section from './Section.jsx';
import { filterAndSort, generateId } from '../utils/helpers.js';

// Запасні дані якщо API недоступне
const FALLBACK_GAMES = [
  { id: 1, title: 'The Witcher 3: Wild Hunt', image: 'https://media.rawg.io/media/games/618/618c2031a07bbff6b4f611f10b6bcdbc.jpg', rating: 4.7, genre: 'RPG', year: 2015, description: 'Відкритий світ, епічна розповідь' },
  { id: 2, title: 'Red Dead Redemption 2', image: 'https://media.rawg.io/media/games/511/5118aff5091a294d1e6f6b6c93d0c957.jpg', rating: 4.8, genre: 'Action', year: 2018, description: 'Захопливий вестерн від Rockstar' },
  { id: 3, title: 'Cyberpunk 2077', image: 'https://media.rawg.io/media/games/26d/26d4437715bee60138dab4a7c8c59c92.jpg', rating: 4.2, genre: 'RPG', year: 2020, description: 'Футуристичний відкритий світ' },
  { id: 4, title: 'Elden Ring', image: 'https://media.rawg.io/media/games/b29/b294fdd866dcdb643e7bab370a552855.jpg', rating: 4.9, genre: 'Action RPG', year: 2022, description: 'Складна гра від FromSoftware' },
  { id: 5, title: 'God of War', image: 'https://media.rawg.io/media/games/4be/4be6a6ad0364751a96229c56bf69be73.jpg', rating: 4.8, genre: 'Action', year: 2018, description: 'Крatos та Атрей у скандинавській міфології' },
  { id: 6, title: 'Minecraft', image: 'https://media.rawg.io/media/games/b4e/b4e4c73d5aa4ec66bbf75375c4a76523.jpg', rating: 4.5, genre: 'Sandbox', year: 2011, description: 'Будуй, виживай, досліджуй' },
  { id: 7, title: 'GTA V', image: 'https://media.rawg.io/media/games/456/456dea5e1c7e3cd07060601f68f6aa07.jpg', rating: 4.6, genre: 'Action', year: 2013, description: 'Відкритий світ у Лос-Сантосі' },
  { id: 8, title: 'Hollow Knight', image: 'https://media.rawg.io/media/games/4cf/4cfc6b7f1850590a4634b08bfab308ab.jpg', rating: 4.7, genre: 'Metroidvania', year: 2017, description: 'Атмосферний платформер-пригода' },
];

export default function App() {
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('rating-desc');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // useEffect — завантаження даних при монтуванні
  useEffect(() => {
    const controller = new AbortController();

    const fetchGames = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Використовуємо запасні дані (RAWG потребує API ключ)
        await new Promise(resolve => setTimeout(resolve, 800)); // імітація запиту
        if (controller.signal.aborted) return;
        setItems(FALLBACK_GAMES);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchGames();
    return () => controller.abort();
  }, []);

  // Фільтрація та сортування
  const visibleItems = filterAndSort(items, searchQuery, sortBy);

  // Додавання нової гри
  function handleAdd(newGame) {
    const game = { ...newGame, id: generateId() };
    setItems(prev => [game, ...prev]);
  }

  // Видалення гри
  function handleDelete(id) {
    setItems(prev => prev.filter(item => item.id !== id));
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      <Header
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        totalCount={items.length}
      />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 20px' }}>

        {/* Додавання нової гри */}
        <Section title="Додати гру">
          <AddItemForm onAdd={handleAdd} />
        </Section>

        {/* Фільтри */}
        <Section title="Сортування">
          <Filter sortBy={sortBy} onSortChange={setSortBy} />
        </Section>

        {/* Список ігор */}
        <Section title={`Ігри (${visibleItems.length})`}>

          {/* Умовний рендеринг */}
          {isLoading && (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--color-text-light)' }}>
              <div style={{
                width: '40px', height: '40px',
                border: '3px solid var(--color-border)',
                borderTopColor: 'var(--color-primary)',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite',
                margin: '0 auto 16px',
              }} />
              Завантаження ігор...
            </div>
          )}

          {error && (
            <div style={{
              background: '#2d1b1b',
              border: '1px solid var(--color-error)',
              color: '#ff7675',
              padding: '16px',
              borderRadius: 'var(--border-radius)',
            }}>
              ⚠️ Помилка: {error}
            </div>
          )}

          {!isLoading && !error && visibleItems.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '60px',
              color: 'var(--color-text-light)',
              background: 'var(--color-surface)',
              borderRadius: 'var(--border-radius)',
            }}>
              🎮 Нічого не знайдено
            </div>
          )}

          {!isLoading && !error && visibleItems.length > 0 && (
            <ItemList items={visibleItems} onDelete={handleDelete} />
          )}

        </Section>

      </main>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
