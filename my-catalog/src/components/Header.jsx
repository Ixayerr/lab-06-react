// components/Header.jsx
export default function Header({ searchQuery, onSearch, totalCount }) {
  return (
    <header style={{
      background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
      padding: '24px 32px',
      borderBottom: '1px solid var(--color-border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '16px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div>
        <h1 style={{
          margin: 0,
          fontSize: 'clamp(1.4rem, 3vw, 2rem)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          🎮 Game Catalog
        </h1>
        <p style={{ margin: '4px 0 0', color: 'var(--color-text-light)', fontSize: '0.85rem' }}>
          {totalCount} ігор у каталозі
        </p>
      </div>

      <input
        type="text"
        value={searchQuery}
        onChange={e => onSearch(e.target.value)}
        placeholder="🔍 Пошук ігор..."
        style={{
          padding: '10px 16px',
          borderRadius: 'var(--border-radius)',
          border: '2px solid var(--color-border)',
          background: 'rgba(255,255,255,0.07)',
          color: 'white',
          fontSize: '0.95rem',
          width: '260px',
          outline: 'none',
          transition: 'border-color var(--transition)',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
        onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
      />
    </header>
  );
}
