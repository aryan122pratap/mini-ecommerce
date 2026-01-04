import ProductCard from './ProductCard';

export default function ProductList({ products, addToCart, cart }) {
  return (
    <div className="product-grid">
      {products.map(p => (
        <ProductCard 
          key={p.id} 
          product={p} 
          addToCart={addToCart} 
          isInCart={cart.some(c => c.id === p.id)} 
        />
      ))}
    </div>
  );
}