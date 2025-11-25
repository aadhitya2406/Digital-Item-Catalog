import React, { useState } from 'react';
import { SearchBar } from '../components/common/SearchBar';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { ItemList } from '../components/items/ItemList';
import { useItems } from '../hooks/useItems';

export const ItemsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const { items, loading, error } = useItems(search);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;

  return (
    <div className="items-page">
      <header className="page-header">
        <h1>Digital Item Catalog</h1>
        <p>Browse our collection of products</p>
      </header>
      
      <div className="search-section">
        <SearchBar onSearch={setSearch} />
      </div>

      <ItemList items={items} />
    </div>
  );
};