function ProductCard({ product, onAddToCart, onViewDetails }) {
  return (
    <article className="product-card">
      <div className="product-image-box" onClick={() => onViewDetails(product.id)}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
        />
      </div>

      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title" onClick={() => onViewDetails(product.id)}>
          {product.title}
        </h3>

        <div className="product-meta">
          <span className="product-price">${Number(product.price).toFixed(2)}</span>
          <span className="product-rating">Rating: {product.rating}</span>
        </div>

        <div className="product-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onViewDetails(product.id)}
          >
            Details
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onAddToCart(product.id, 1)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
