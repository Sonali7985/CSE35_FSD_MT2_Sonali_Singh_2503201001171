import React from 'react';

function Navbar({ searchQuery, setSearchQuery, onSearch, onReset, totalItems, onOpenCart }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="navbar">
      <div className="logo" onClick={onReset} style={{ cursor: 'pointer' }}>
        ShopExpress
      </div>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search products (e.g., phone)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">Search</button>
        {searchQuery && (
          <button type="button" className="btn btn-outline" onClick={onReset}>
            Clear
          </button>
        )}
      </form>

      <button className="btn btn-primary" onClick={onOpenCart}>
        Cart ({totalItems})
      </button>
    </header>
  );
}

export default Navbar;
