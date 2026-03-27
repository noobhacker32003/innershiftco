/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './CartContext';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import BulkOrders from './pages/BulkOrders';
import Mission from './pages/Mission';
import EventsServices from './pages/EventsServices';
import Reviews from './pages/Reviews';
import About from './pages/About';
import Contact from './pages/Contact';
import DisciplineJournal from './pages/DisciplineJournal';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="products" element={<Products />} />
            <Route path="products/discipline-journal" element={<DisciplineJournal />} />
            <Route path="bulk-orders" element={<BulkOrders />} />
            <Route path="mission" element={<Mission />} />
            <Route path="events" element={<EventsServices />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </Router>
    </CartProvider>
  );
}
