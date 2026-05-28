// components/ItemList.jsx
import ItemCard from './ItemCard.jsx';

export default function ItemList({ items, onDelete }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
      gap: '20px',
    }}>
      {items.map(item => (
        <ItemCard
          key={item.id}
          {...item}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
