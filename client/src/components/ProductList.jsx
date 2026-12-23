import ProductCard from "./ProductCard.jsx";

function ProductList({ products, loading, activeSearch, onAddToCart, onViewDetails }) {
  if (loading) {
    return <p className="status-box">Loading products...</p>;
  }

  if (products.length === 0) {
    return (
      <div className="status-box">
        <p>
          {activeSearch
            ? `No products found for "${activeSearch}".`
            : "No products available right now."}
        </p>
      </div>
    );
  }

  return (
    <section className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onViewDetails={onViewDetails}
        />
      ))}
    </section>
  );
}

export default ProductList;
