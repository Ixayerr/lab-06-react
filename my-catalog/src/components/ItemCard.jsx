// components/ItemCard.jsx
import { starsFromRating } from '../utils/helpers.js';

export default function ItemCard({ id, title, image, rating, genre, year, description, onDelete }) {
  return (
    <div style={{
      background: 'var(--color-surface)',
      borderRadius: 'var(--border-radius)',
      overflow: 'hidden',
      border: '1px solid var(--color-border)',
      transition: 'transform var(--transition), box-shadow var(--transition)',
      display: 'flex',
      flexDirection: 'column',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 30px rgba(108, 92, 231, 0.3)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Зображення */}
      <div style={{ position: 'relative', overflow: 'hidden', height: '180px' }}>
        <img
          src={image}
          alt={title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
          onError={e => { e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'; }}
        />
        {/* Бейдж жанру */}
        <span style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          background: 'var(--color-primary)',
          color: 'white',
          padding: '3px 10px',
          borderRadius: '20px',
          fontSize: '0.75rem',
          fontWeight: '600',
        }}>
          {genre}
        </span>
        {/* Рік */}
        {year && (
          <span style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            background: 'rgba(0,0,0,0.7)',
            color: 'white',
            padding: '3px 10px',
            borderRadius: '20px',
            fontSize: '0.75rem',
          }}>
            {year}
          </span>
        )}
      </div>

      {/* Контент */}
      <div style={{ padding: '14px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h3 style={{
          margin: 0,
          fontSize: '1rem',
          color: 'white',
          lineHeight: 1.3,
        }}>
          {title}
        </h3>

        <div style={{ color: '#f9ca24', fontSize: '1rem', letterSpacing: '2px' }}>
          {starsFromRating(rating)}
          <span style={{ color: 'var(--color-text-light)', fontSize: '0.8rem', marginLeft: '6px' }}>
            {rating.toFixed(1)}
          </span>
        </div>

        <p style={{
          margin: 0,
          fontSize: '0.8rem',
          color: 'var(--color-text-light)',
          flex: 1,
        }}>
          {description}
        </p>

        <button
          onClick={() => onDelete(id)}
          style={{
            marginTop: 'auto',
            padding: '7px',
            background: 'transparent',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
            color: 'var(--color-text-light)',
            fontSize: '0.8rem',
            transition: 'all var(--transition)',
          }}
          onMouseEnter={e => {
            e.target.style.background = 'var(--color-error)';
            e.target.style.borderColor = 'var(--color-error)';
            e.target.style.color = 'white';
          }}
          onMouseLeave={e => {
            e.target.style.background = 'transparent';
            e.target.style.borderColor = 'var(--color-border)';
            e.target.style.color = 'var(--color-text-light)';
          }}
        >
          🗑 Видалити
        </button>
      </div>
    </div>
  );
}
