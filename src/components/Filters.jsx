import React from 'react';

const Filters = ({ categoryFilter, setCategoryFilter, sortOrder, setSortOrder, categories }) => {
  return (
    <div className="filters-sort-container">
      <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
        {categories.map(category => (
          <option key={category} value={category}>{category}</option>
        ))}
      </select>

      <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="none">Sort by (default)</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
      </select>
    </div>
  );
};

export default Filters;
