import React from 'react';
import Footer from "../Components/Footer/Footer";
import Navbar from "../Components/Navbar/Navbar";
import './MainLayout.css';
import OrderBanner from '../Components/OrderBanner/OrderBanner'; // <-- 1. IMPORT the new (free) component

function MainLayout({ children }) {
  return (
    <div className="main-layout-container">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
      <OrderBanner /> {/* <-- 2. ADD the (free) component here */}
      <Footer />
    </div>
  );
}

export default MainLayout;

