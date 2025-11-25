# Digital Item Catalog Viewer

A modern full-stack web application for browsing and requesting digital items, built with React, TypeScript, and FastAPI.

## 🚀 Features

- **Browse Items**: View all available items with search functionality
- **Item Details**: Detailed view of each item with full description
- **Submit Requests**: Submit interest forms for specific items
- **Real-time Search**: Debounced search with instant results
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Loading indicators for all async operations
- **Responsive Design**: Mobile-first design that works on all devices
- **Type Safety**: Full TypeScript implementation for type safety

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **Python** (v3.8 or higher)
- **npm** or **yarn**

## 🛠️ Installation & Setup

### Backend Setup

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Create a virtual environment** (recommended):
   ```bash
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Start the FastAPI server**:
   ```bash
   uvicorn app.main:app --reload
   ```

   The backend will be available at: `http://localhost:8000`
   API documentation: `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

   The frontend will be available at: `http://localhost:5173`

## 📁 Project Structure

```
digital-item-catalog/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py           # FastAPI application and routes
│   │   └── models.py          # Pydantic models
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── client.ts      # API client for backend communication
│   │   ├── components/
│   │   │   ├── common/        # Reusable UI components
│   │   │   ├── items/         # Item-related components
│   │   │   └── forms/         # Form components
│   │   ├── pages/
│   │   │   ├── ItemsPage.tsx  # Main catalog page
│   │   │   └── ItemDetailPage.tsx # Item detail page
│   │   ├── types/
│   │   │   └── index.ts       # TypeScript type definitions
│   │   ├── hooks/
│   │   │   └── useItems.ts    # Custom React hooks
│   │   ├── App.tsx            # Main app component
│   │   ├── main.tsx           # Entry point
│   │   └── index.css          # Global styles
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
└── README.md
```

## 🔌 API Endpoints

### Base URL
```
http://localhost:8000
```

### Endpoints

#### 1. Get All Items
```
GET /items
```

**Query Parameters**:
- `search` (optional): Filter items by name or description
- `category` (optional): Filter items by category

**Response**:
```json
[
  {
    "id": 1,
    "name": "Wireless Headphones",
    "description": "High-quality wireless headphones...",
    "category": "Electronics",
    "price": 199.99,
    "image_url": "https://..."
  }
]
```

#### 2. Get Item by ID
```
GET /items/{item_id}
```

**Response**:
```json
{
  "id": 1,
  "name": "Wireless Headphones",
  "description": "High-quality wireless headphones with noise cancellation...",
  "category": "Electronics",
  "price": 199.99,
  "image_url": "https://..."
}
```

**Error Response** (404):
```json
{
  "detail": "Item not found"
}
```

#### 3. Submit Item Request
```
POST /items/{item_id}/submit
```

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I'm interested in this product..."
}
```

**Response**:
```json
{
  "success": true,
  "message": "Your request for 'Wireless Headphones' has been submitted successfully!",
  "submission_id": 1
}
```

**Error Response** (404):
```json
{
  "detail": "Item not found"
}
```

## 🎨 Key Features Explained

### 1. API Client Architecture

The `apiClient` in `src/api/client.ts` centralizes all API communication:
- Single source of truth for API calls
- Consistent error handling
- Easy to mock for testing
- Type-safe responses

### 2. Custom Hooks

The `useItems` hook demonstrates best practices:
- Encapsulates data fetching logic
- Manages loading and error states
- Automatic refetching when dependencies change

### 3. Error Handling

Multi-layered error handling approach:
- **API Level**: Catches network errors and HTTP errors
- **Component Level**: Displays user-friendly error messages
- **Form Level**: Client-side validation before submission

### 4. Loading States

Every async operation shows loading indicators:
- Prevents multiple submissions
- Improves user experience
- Provides visual feedback

### 5. Search Functionality

Debounced search implementation:
- 300ms delay to reduce API calls
- Automatic cleanup on component unmount
- Smooth user experience

## 🔒 Best Practices Implemented

### TypeScript
- Strict type checking enabled
- Interface definitions for all data structures
- No `any` types used
- Type-safe API responses

### React
- Functional components with hooks
- Proper dependency arrays in `useEffect`
- Single responsibility principle
- Reusable component architecture

### API Design
- RESTful endpoints
- Proper HTTP status codes
- CORS configuration for development
- Pydantic validation

### Error Handling
- Try-catch blocks for async operations
- User-friendly error messages
- Retry functionality where appropriate
- Form validation with clear feedback

### Performance
- Debounced search
- Efficient re-renders
- Lazy loading ready structure
- Optimized images

## 🚀 Production Deployment

### Backend Deployment

1. **Set environment variables**:
   ```bash
   export ALLOWED_ORIGINS="https://your-frontend-domain.com"
   ```

2. **Update CORS in `main.py`**:
   ```python
   allow_origins=[os.getenv("ALLOWED_ORIGINS", "http://localhost:5173")]
   ```

3. **Deploy to a service** (Heroku, AWS, Railway, etc.):
   ```bash
   # Example for Railway
   railway up
   ```

### Frontend Deployment

1. **Update API URL** in `src/api/client.ts`:
   ```typescript
   const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
   ```

2. **Build for production**:
   ```bash
   npm run build
   ```

3. **Deploy the `dist` folder** to Vercel, Netlify, or similar:
   ```bash
   # Example for Vercel
   vercel deploy
   ```

## 🧪 Testing

### Manual Testing Checklist

- [ ] All items display correctly on the catalog page
- [ ] Search filters items properly
- [ ] Clicking an item navigates to detail page
- [ ] Item details display correctly
- [ ] Form validation works (empty fields, invalid email)
- [ ] Successful submission shows success message
- [ ] Error states display when backend is down
- [ ] Loading indicators appear during API calls
- [ ] Back button returns to catalog
- [ ] Responsive design works on mobile

### API Testing

Use the interactive API docs at `http://localhost:8000/docs` to test endpoints directly.

## 🐛 Troubleshooting

### CORS Errors
If you see CORS errors, ensure:
- Backend is running on port 8000
- Frontend is running on port 5173
- CORS middleware is properly configured

### Port Already in Use
```bash
# Kill process on port 8000 (backend)
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:8000 | xargs kill

# Kill process on port 5173 (frontend)
lsof -ti:5173 | xargs kill
```

### Module Not Found
```bash
# Backend
pip install -r requirements.txt

# Frontend
rm -rf node_modules package-lock.json
npm install
```

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev/)

## 📝 Future Enhancements

- [ ] Add authentication and user accounts
- [ ] Implement pagination for large catalogs
- [ ] Add filtering by multiple categories
- [ ] Implement sorting (price, name, date)
- [ ] Add to favorites/wishlist feature
- [ ] Email notifications for submissions
- [ ] Admin dashboard for managing items
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Unit and integration tests
- [ ] Docker containerization

## 👨‍💻 Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload during development
2. **API Documentation**: Access interactive API docs at `/docs`
3. **Type Checking**: Run `npm run type-check` to verify TypeScript types
4. **Code Formatting**: Consider adding Prettier and ESLint for consistent code style

## 📄 License

This project is for internship/educational purposes.

---

**Created with ❤️ for learning full-stack development**