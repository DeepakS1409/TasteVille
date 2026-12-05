import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Landing } from './pages/Landing';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { ProductDetails } from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import Profile from './pages/Profile';
import Offers from './pages/Offers';
import Favourites from './pages/Favourites';
import { CartProvider, useCart } from './context/CartContext';
import './assets/theme.css';

function ProductDetailsRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  return (
    <ProductDetails
      productId={id}
      onAddToCart={addToCart}
      onBack={() => navigate('/menu')}
    />
  );
}

function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount, addToCart } = useCart();
  const isLanding = location.pathname === '/';

  return (
    <>
      {!isLanding && <Navbar cartCount={cartCount} />}
      <Routes>
        {/* Member 1 Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />

        {/* Member 2 Routes */}
        <Route
          path="/menu"
          element={
            <Menu
              onAddToCart={addToCart}
              onSelectProduct={(item) => navigate(`/product/${item.id}`)}
            />
          }
        />
        <Route path="/product/:id" element={<ProductDetailsRoute />} />

        {/* Member 3 Routes */}
        <Route path="/cart" element={<Cart onNavigate={navigate} />} />
        <Route path="/checkout" element={<Checkout onNavigate={navigate} />} />
        <Route path="/orders" element={<MyOrders onNavigate={navigate} />} />
        <Route path="/my-orders" element={<MyOrders onNavigate={navigate} />} />
        <Route path="/profile" element={<Profile onNavigate={navigate} />} />
        <Route path="/offers" element={<Offers onNavigate={navigate} />} />
        <Route path="/favourites" element={<Favourites onNavigate={navigate} />} />
        <Route path="*" element={<Landing />} />
      </Routes>
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppLayout />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
