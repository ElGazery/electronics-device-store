# Electronics Store - Modern E-commerce Frontend

A modern, scalable e-commerce frontend for electronic devices built with React. This application is fully decoupled and designed to communicate with an ASP.NET Core backend API, but currently includes mock data for demonstration purposes.

## 🚀 Features

- **Modern React Architecture**: Built with functional components, hooks, and latest React patterns
- **Responsive Design**: Fully responsive design that works on mobile, tablet, and desktop
- **State Management**: Context API for global state management with React Query for server state
- **Authentication**: JWT-based authentication with protected routes (mock implementation)
- **Shopping Cart**: Persistent shopping cart with local storage
- **Product Management**: Advanced filtering, sorting, and search functionality
- **Checkout Process**: Complete checkout flow with form validation
- **Performance Optimized**: Code splitting, lazy loading, and optimized bundle size
- **Error Handling**: Comprehensive error boundaries and user-friendly error messages
- **Mock Data**: Sample products with real images for demonstration

## 🛠 Tech Stack

- **React 18** - Modern React with functional components
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **React Query** - Server state management and caching
- **React Hook Form** - Form handling and validation
- **Axios** - HTTP client for API calls
- **Lucide React** - Modern icon library

## 📱 Live Demo

The application is currently running with mock data and includes:

- **12 Sample Products** across 5 categories (Smartphones, Laptops, Audio, Wearables, Accessories)
- **Real Product Images** from Unsplash
- **Working Authentication** (use demo credentials)
- **Functional Shopping Cart** and checkout process
- **Responsive Design** that works on all devices

### Demo Credentials
- **Email:** john@example.com
- **Password:** password123

## 🎯 Sample Products Included

### Smartphones
- iPhone 15 Pro Max - $1,199 (Featured)
- Samsung Galaxy S24 Ultra - $1,099 (Featured)
- Google Pixel 8 Pro - $899

### Laptops
- MacBook Pro 16-inch M3 Max - $2,499 (Featured)
- Dell XPS 15 OLED - $1,899 (Featured)
- ASUS ROG Strix G16 Gaming - $1,599

### Audio
- Sony WH-1000XM5 Headphones - $349 (Featured)
- AirPods Pro (2nd Gen) - $229 (Featured)

### Wearables
- Apple Watch Series 9 - $399 (Featured)
- Samsung Galaxy Watch 6 - $299

### Accessories
- Anker PowerCore 10000 PD - $49
- Logitech MX Master 3S Mouse - $99 (Featured)

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── LoadingSpinner.jsx
│   ├── ErrorBoundary.jsx
│   └── ProtectedRoute.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── OrderSuccess.jsx
│   ├── Login.jsx
│   └── Register.jsx
├── layouts/            # Layout components
│   └── Layout.jsx
├── services/           # API service layer (with mock data)
│   ├── api.js
│   ├── productService.js
│   ├── authService.js
│   └── orderService.js
├── context/            # React Context providers
│   ├── AuthContext.jsx
│   └── CartContext.jsx
├── data/               # Mock data
│   └── mockProducts.js
├── hooks/              # Custom React hooks
│   ├── useLocalStorage.js
│   └── useDebounce.js
├── utils/              # Utility functions
│   ├── formatters.js
│   └── constants.js
├── assets/             # Static assets
└── App.jsx             # Main App component
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd electronics-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your backend API URL:
   ```
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_APP_NAME=Electronics Store
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to the URL shown in the terminal (usually `http://localhost:3000`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🔌 API Integration

The frontend is designed to work with the following backend API endpoints:

### Products
- `GET /api/products` - Get all products with optional filters
- `GET /api/products/{id}` - Get single product
- `GET /api/products/categories` - Get product categories
- `GET /api/products/featured` - Get featured products
- `GET /api/products/search?q={query}` - Search products

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/{id}` - Get single order

### Switching to Real API

To connect to your ASP.NET Core backend:

1. Set `USE_MOCK_DATA = false` in:
   - `src/services/productService.js`
   - `src/services/authService.js`
   - `src/services/orderService.js`

2. Update `VITE_API_BASE_URL` in your `.env` file

## 🎨 UI/UX Features

### Home Page
- Hero section with call-to-action
- Product categories grid with icons
- Featured products showcase
- Best deals section with product images
- Newsletter signup

### Products Page
- Advanced filtering (category, brand, price range)
- Multiple sorting options (price, rating, popularity, newest)
- Grid/List view toggle
- Search functionality
- Real-time filter updates

### Product Details
- Image gallery with thumbnails
- Detailed specifications
- Customer reviews and ratings
- Add to cart functionality
- Stock status indicators
- Discount badges

### Shopping Cart
- Item quantity management
- Price calculations with tax
- Persistent storage
- Order summary
- Empty state handling

### Checkout
- Multi-step checkout process
- Form validation with React Hook Form
- Shipping information
- Payment processing (mock)
- Order confirmation

### Authentication
- Login/Register forms with validation
- Demo credentials display
- JWT token management
- Protected routes
- User session persistence

## 🔒 Security Features

- JWT token-based authentication
- Automatic token refresh (mock)
- Protected routes
- Input validation and sanitization
- Secure local storage handling
- Error boundary protection

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1440px+)

## 🚀 Performance Optimizations

- Code splitting with React.lazy()
- Image optimization and lazy loading
- Bundle size optimization
- Efficient re-rendering with React.memo
- Debounced search functionality
- Cached API responses with React Query
- Error boundaries for graceful error handling

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

The project uses:
- ESLint for code linting
- Prettier for code formatting (recommended)
- Tailwind CSS for styling

## 🔧 Customization

### Adding New Products

Edit `src/data/mockProducts.js` to add new products:

```javascript
{
  id: 13,
  name: "New Product",
  description: "Product description",
  price: 299,
  originalPrice: 349, // Optional for discounts
  category: "category-slug",
  brand: "Brand Name",
  imageUrl: "https://images.unsplash.com/photo-...",
  inStock: true,
  rating: 4.5,
  reviewCount: 123,
  featured: true, // Optional
  specifications: {
    // Product specs
  }
}
```

### Styling
The application uses Tailwind CSS for styling. You can customize the design by:
- Modifying `tailwind.config.js`
- Updating CSS variables in `src/index.css`
- Creating custom component styles

### API Integration
To integrate with your backend:
1. Update API endpoints in `src/services/`
2. Modify data models as needed
3. Update authentication flow if required
4. Set `USE_MOCK_DATA = false` in service files

## 📦 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy the dist folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy the dist folder to Netlify
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 🐛 Bug Fixes & Improvements

### Recent Fixes
- ✅ Fixed Tailwind CSS v4 compatibility issues
- ✅ Added proper image error handling
- ✅ Implemented comprehensive error boundaries
- ✅ Added mock data with real product images
- ✅ Fixed responsive design issues
- ✅ Added loading states and error messages
- ✅ Implemented proper form validation
- ✅ Added discount badges and pricing display
- ✅ Fixed cart persistence and calculations

### Known Issues
- Mock authentication doesn't persist across browser sessions
- Image loading might be slow on first visit (external URLs)
- Some advanced filtering options are UI-only (not connected to mock data filtering)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Contact the development team

---

**Note**: This frontend is designed to work with an ASP.NET Core backend but currently runs with mock data for demonstration. The mock data includes realistic products with images and full e-commerce functionality.