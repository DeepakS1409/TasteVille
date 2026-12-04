import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Landing } from './pages/Landing';
import { Home } from './pages/Home';
import './assets/theme.css';

function AppLayout() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <>
      {!isLanding && <Navbar />}
      <Routes>
        {/* Member 1 Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />

        {/*
          Integration Coordinator Notes for Member 2 & Member 3:
          Register your assigned page components on the shared routes below:
          - /menu
          - /product/:id
          - /cart
          - /checkout
          - /orders
          - /profile
          - /offers
          - /favourites
        */}
      </Routes>
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
