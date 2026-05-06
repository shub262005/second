import React, { useState } from 'react';
import './App.css';

const MOCK_PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 99.99 },
  { id: 2, name: 'Running Shoes', category: 'Sports', price: 59.99 },
  { id: 3, name: 'Coffee Maker', category: 'Home', price: 45.00 },
  { id: 4, name: 'Smartphone', category: 'Electronics', price: 699.00 },
  { id: 5, name: 'Yoga Mat', category: 'Sports', price: 25.00 },
  { id: 6, name: 'Blender', category: 'Home', price: 35.50 },
  { id: 7, name: 'Laptop', category: 'Electronics', price: 999.99 },
  { id: 8, name: 'Tennis Racket', category: 'Sports', price: 120.00 }
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Electronics', 'Sports', 'Home'];

  // Filter logic: Check both search term and selected category
  const filteredProducts = MOCK_PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-container">
      <header className="header">
        <h1>Product Catalogue</h1>
      </header>
      
      <main className="main-content">
        {/* Controls Section */}
        <div className="controls">
          <input 
            type="text" 
            placeholder="Search products by name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {/* Product Grid Section */}
        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  {/* Simple image placeholder */}
                  <span>Image</span>
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-category">{product.category}</p>
                  <p className="product-price">${product.price.toFixed(2)}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">No products found. Try adjusting your filters.</div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
