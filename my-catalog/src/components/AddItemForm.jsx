// components/AddItemForm.jsx
import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    year: '',
    rating: '3',
    image: '',
    description: '',
  });

  const [isOpen, setIsOpen] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.title.trim()) return;

    onAdd({
      title: formData.title.trim(),
      genre: formData.genre.trim() || 'Інше',
      year: formData.year ? Number(formData.year) : new Date().getFullYear(),
      rating: Number(formData.rating),
      image: formData.image.trim() || 'https://via.placeholder.com/300x200?text=Game',
      description: formData.description.trim() || 'Додано користувачем',
    });

    setFormData({ title: '', genre: '', year: '', rating: '3', image: '', description: '' });
    setIsOpen(false);
  }

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '2px solid var(--color-border)',
    background: 'var(--color-surface2)',
    color: 'var(--color-text)',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.25s ease',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '6px',
    fontSize: '0.85rem',
    color: 'var(--color-text-light)',
  };

  return (
    <div>
      <button
        onClick={() => setIsOpen(prev => !prev)}
        style={{
          padding: '12px 24px',
          background: 'var(--color-primary)',
          color: 'white',
          border: 'none',
          borderRadius: 'var(--border-radius)',
          fontSize: '0.95rem',
          fontWeight: '600',
          transition: 'background var(--transition), transform var(--transition)',
        }}
        onMouseEnter={e => e.target.style.background = '#5a4bd1'}
        onMouseLeave={e => e.target.style.background = 'var(--color-primary)'}
      >
        {isOpen ? '✕ Закрити' : '+ Додати гру'}
      </button>

      {isOpen && (
        <form
          onSubmit={handleSubmit}
          style={{
            marginTop: '16px',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--border-radius)',
            padding: '24px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
          }}
        >
          <div>
            <label style={labelStyle}>Назва *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Назва гри"
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Жанр</label>
            <input
              type="text"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              placeholder="Action, RPG, Strategy..."
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Рік виходу</label>
            <input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              placeholder="2024"
              min="1970"
              max="2030"
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Рейтинг (1-5): {formData.rating}</label>
            <input
              type="range"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              min="1"
              max="5"
              step="0.5"
              style={{ width: '100%', accentColor: 'var(--color-primary)' }}
            />
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>URL зображення</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://..."
              style={inputStyle}
            />
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>Опис</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Короткий опис гри..."
              rows={3}
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              style={{
                padding: '10px 20px',
                background: 'transparent',
                border: '2px solid var(--color-border)',
                borderRadius: '8px',
                color: 'var(--color-text-light)',
                fontSize: '0.9rem',
              }}
            >
              Скасувати
            </button>
            <button
              type="submit"
              disabled={!formData.title.trim()}
              style={{
                padding: '10px 24px',
                background: 'var(--color-secondary)',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                fontSize: '0.9rem',
                fontWeight: '600',
                opacity: formData.title.trim() ? 1 : 0.5,
                cursor: formData.title.trim() ? 'pointer' : 'not-allowed',
              }}
            >
              ✓ Додати
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
