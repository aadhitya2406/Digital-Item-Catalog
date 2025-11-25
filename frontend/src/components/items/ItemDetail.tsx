import React from 'react';
import { Item } from '../../types';

interface ItemDetailProps {
  item: Item;
}

export const ItemDetail: React.FC<ItemDetailProps> = ({ item }) => {
  return (
    <div className="item-detail">
      {item.image_url && (
        <img 
          src={item.image_url} 
          alt={item.name}
          className="detail-image"
        />
      )}
      <div className="detail-content">
        <h1>{item.name}</h1>
        <p className="category-badge">{item.category}</p>
        <p className="price-large">${item.price.toFixed(2)}</p>
        <div className="description-section">
          <h2>Description</h2>
          <p>{item.description}</p>
        </div>
      </div>
    </div>
  );
};
