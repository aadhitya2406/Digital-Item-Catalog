import React from 'react';
import { Item } from '../../types';
import { Link } from 'react-router-dom';

interface ItemCardProps {
  item: Item;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  return (
    <Link to={`/items/${item.id}`} className="item-card">
      {item.image_url && (
        <img 
          src={item.image_url} 
          alt={item.name}
          className="item-image"
        />
      )}
      <div className="item-content">
        <h3>{item.name}</h3>
        <p className="category">{item.category}</p>
        <p className="price">${item.price.toFixed(2)}</p>
        <p className="description">{item.description.substring(0, 100)}...</p>
      </div>
    </Link>
  );
};
