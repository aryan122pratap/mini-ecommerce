import React, { useState, useEffect, useMemo } from 'react';
import ProductList from './components/ProductList';
import FilterBar from './components/FilterBar';
import Cart from './components/Cart';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // LocalStorage Persistence
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // State for Filters
  const [searchTerm, setSearchTerm] = useState(''); 
  const [debouncedSearch, setDebouncedSearch] = useState(''); 
  const [category, setCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('');

  // Debounce Search Effect
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Save Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Fetch API Data
  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=100')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch:", err);
        setLoading(false);
      });
  }, []);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = products.filter(p => 
      p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) &&
      (category === 'All' || p.category === category)
    );
    if (sortOrder === 'low') result.sort((a, b) => a.price - b.price);
    if (sortOrder === 'high') result.sort((a, b) => b.price - a.price);
    return result;
  }, [products, debouncedSearch, category, sortOrder]);

  // Cart Functions
  const addToCart = (product) => {
    if (!cart.find(item => item.id === product.id)) {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQty = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        if (newQty > 0 && newQty <= item.stock) return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));

  if (loading) return <div style={{padding: '50px', textAlign: 'center'}}>Loading products...</div>;

  return (
    <div className="app-container">
      <header>
        <h1>Mini E-Commerce</h1>
      </header>
      
      <main className="main-content">
        <div className="shop-section">
          <FilterBar 
            search={searchTerm} setSearch={setSearchTerm} 
            category={category} setCategory={setCategory}
            sortOrder={sortOrder} setSortOrder={setSortOrder}
            onClear={() => { setSearchTerm(''); setCategory('All'); setSortOrder(''); }}
            categories={[...new Set(products.map(p => p.category))]}
          />
          
          <ProductList 
            products={filteredProducts} 
            addToCart={addToCart} 
            cart={cart} 
          />
          
          {filteredProducts.length === 0 && (
            <p style={{textAlign: 'center', marginTop: '20px'}}>No products found.</p>
          )}
        </div>

        <Cart 
          cart={cart} 
          updateQty={updateQty} 
          remove={removeFromCart} 
        />
      </main>
    </div>
  );
}

export default App;