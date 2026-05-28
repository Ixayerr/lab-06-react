// components/Section.jsx
// Компонент-обгортка — використовує проп children
export default function Section({ title, children }) {
  return (
    <section style={{
      marginBottom: '32px',
    }}>
      {title && (
        <h2 style={{
          margin: '0 0 16px',
          fontSize: '1.1rem',
          color: 'var(--color-text-light)',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          borderBottom: '1px solid var(--color-border)',
          paddingBottom: '8px',
        }}>
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
