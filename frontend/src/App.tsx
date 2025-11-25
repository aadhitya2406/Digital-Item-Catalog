import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ItemsPage } from './pages/ItemsPage';
import { ItemDetailPage } from './pages/ItemDetailPage';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<ItemsPage />} />
          <Route path="/items/:id" element={<ItemDetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;