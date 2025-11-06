import React, { useState, useEffect, useMemo } from 'react';
import ProductList from './components/ProductList';
import Filters from './components/Filters';
import SearchBar from './components/SearchBar';
import productsData from './data/products.json';
import './index.css';

const App = () => {
  const [allProducts] = useState(productsData); // Store original data
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('none'); // 'none', 'price_asc', 'price_desc'
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Derive the filtered and sorted list using useMemo for performance optimization
  const filteredAndSortedProducts = useMemo(() => {
    let filteredData = [...allProducts];

    // 1. Filtering by search term
    if (searchTerm) {
      filteredData = filteredData.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 2. Filtering by category
    if (categoryFilter !== 'All') {
      filteredData = filteredData.filter(product => product.category === categoryFilter);
    }

    // 3. Sorting
    if (sortOrder === 'price_asc') {
      filteredData.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price_desc') {
      filteredData.sort((a, b) => b.price - a.price);
    } else if (sortOrder === 'none') {
        // Optionally re-sort to original order or by name by default
        filteredData.sort((a, b) => a.id - b.id); 
    }

    return filteredData;
  }, [allProducts, searchTerm, sortOrder, categoryFilter]); // Dependencies

  return (
    <div className="app-container">
      <h1>Product Listing</h1>
      <div className="controls-container">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <Filters 
          categoryFilter={categoryFilter} 
          setCategoryFilter={setCategoryFilter} 
          sortOrder={sortOrder} 
          setSortOrder={setSortOrder} 
          categories={['All', ...new Set(allProducts.map(p => p.category))]} // Dynamically get categories
        />
      </div>
      <ProductList products={filteredAndSortedProducts} />
    </div>
  );
};

export default App;
