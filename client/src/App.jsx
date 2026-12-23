import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import './App.css';

const API_BASE = 'http://localhost:5000';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [summary, setSummary] = useState({ totalItems: 0, totalPrice: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const normalizeProducts = (data) => {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.products)) return data.products;
    return [];
  };

  const fetchProducts = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch(`${API_BASE}/products`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setProducts(normalizeProducts(data));
    } catch (err) {
      console.error('Error fetching products:', err);
      setProducts([]);
      setErrorMsg(`Failed to load products: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      fetchProducts();
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch(`${API_BASE}/products/search?q=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setProducts(normalizeProducts(data));
    } catch (err) {
      console.error('Error searching products:', err);
      setProducts([]);
      setErrorMsg(`Search failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/products/${id}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setSelectedProduct(data);
    } catch (err) {
      console.error('Error fetching product details:', err);
    }
  };

  const refreshCart = async () => {
    try {
      const [cartRes, summaryRes] = await Promise.all([
        fetch(`${API_BASE}/cart`),
        fetch(`${API_BASE}/cart/summary`)
      ]);
      const cartData = await cartRes.json();
      const summaryData = await summaryRes.json();
      setCart(Array.isArray(cartData) ? cartData : []);
      setSummary({
        totalItems: summaryData?.totalItems ?? 0,
        totalPrice: summaryData?.totalPrice ?? 0
      });
    } catch (err) {
      console.error('Error fetching cart:', err);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity: 1 })
      });
      refreshCart();
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  const handleUpdateQty = async (id, quantity) => {
    try {
      await fetch(`${API_BASE}/cart/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity })
      });
      refreshCart();
    } catch (err) {
      console.error('Error updating quantity:', err);
    }
  };

  const handleRemoveItem = async (id) => {
    try {
      await fetch(`${API_BASE}/cart/${id}`, { method: 'DELETE' });
      refreshCart();
    } catch (err) {
      console.error('Error removing item:', err);
    }
  };

  const handleClearCart = async () => {
    try {
      await fetch(`${API_BASE}/cart`, { method: 'DELETE' });
      refreshCart();
    } catch (err) {
      console.error('Error clearing cart:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
    refreshCart();
  }, []);

  return (
    <div>
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleSearch}
        onReset={() => {
          setSearchQuery('');
          fetchProducts();
        }}
        totalItems={summary.totalItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="container">
        {loading ? (
          <p className="status-msg">Loading products...</p>
        ) : errorMsg ? (
          <p className="status-msg">{errorMsg}</p>
        ) : products.length === 0 ? (
          <p className="status-msg">No products found.</p>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        )}
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        summary={summary}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

export default App;
