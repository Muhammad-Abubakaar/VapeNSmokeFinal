import React, { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import MenuView from './MenuView';
import Cart from './Cart';
import Checkout from './Checkout';
import Payment from './Payment';
import './UserMenu.css';

const UserMenu = () => {
  return (
    <div className="user-menu">
      <header className="user-header">
        <div className="header-content">
          <h1 className="header-title">Vape N Smoke</h1>
          <NavLink to="/" className="home-link">Home</NavLink>
        </div>
      </header>

      <nav className="user-nav">
        <NavLink
          to="/user"
          end
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          Menu
        </NavLink>
        <NavLink
          to="/user/cart"
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          Cart
        </NavLink>
      </nav>

      <main className="user-main">
        <Routes>
          <Route index element={<MenuView />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="payment" element={<Payment />} />
        </Routes>
      </main>
    </div>
  );
};

export default UserMenu;

