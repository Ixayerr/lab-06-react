// components/Filter.jsx
export default function Filter({ sortBy, onSortChange }) {
  const options = [
    { value: 'rating-desc', label: '⭐ Рейтинг (спадання)' },
    { value: 'rating-asc', label: '⭐ Рейтинг (зростання)' },
    { value: 'title-asc', label: '🔤 Назва (А-Я)' },
    { value: 'title-desc', label: '🔤 Назва (Я-А)' },
    { value: 'year-desc', label: '📅 Рік (новіші)' },
  ];

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      flexWrap: 'wrap',
    }}>
      <span style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>
        Сортування:
      </span>
      <select
        value={sortBy}
        onChange={e => onSortChange(e.target.value)}
        style={{
          padding: '8px 14px',
          borderRadius: 'var(--border-radius)',
          border: '2px solid var(--color-border)',
          background: 'var(--color-surface)',
          color: 'var(--color-text)',
          fontSize: '0.9rem',
          cursor: 'pointer',
          outline: 'none',
        }}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
