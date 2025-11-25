import React from 'react';
import { Item } from '../../types';
import { ItemCard } from './ItemCard';

interface ItemListProps {
  items: Item[];
}

export const ItemList: React.FC<ItemListProps> = ({ items }) => {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>No items found. Try adjusting your search.</p>
      </div>
    );
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
};
