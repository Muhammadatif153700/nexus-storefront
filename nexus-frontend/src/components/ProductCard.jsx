export default function ProductCard({ product, onAddToCart, onDelete }) {
  const renderStars = (rating) => {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) html += '<i class="bi bi-star-fill star-rating"></i>';
      else if (rating >= i - 0.5) html += '<i class="bi bi-star-half star-rating"></i>';
      else html += '<i class="bi bi-star text-muted"></i>';
    }
    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  };

  return (
    <div className="product-card-item">
      <div className="product-card position-relative">
        <button 
          onClick={() => onDelete(product.id)}
          className="btn btn-danger btn-sm position-absolute top-0 start-0 m-3 rounded-circle"
          title="Delete Product"
          style={{ zIndex: 10 }}
        >
          <i className="bi bi-trash"></i>
        </button>
        <div className="product-img-wrapper">
          <img src={product.image} alt={product.name} onError={(e) => { e.target.src = 'https://via.placeholder.com/400x280?text=Image+Error'; }} />
          <span className="badge bg-dark text-white position-absolute top-0 end-0 m-4 fs-6 px-3 py-2 rounded-pill">
            {product.category}
          </span>
        </div>
        <div className="p-4 d-flex flex-column flex-grow-1">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h3 className="fw-bold mb-0 text-dark fs-3 text-truncate" title={product.name}>{product.name}</h3>
            <span className="fw-bold text-dark fs-3">${Number(product.price).toFixed(2)}</span>
          </div>
          <div className="fs-6 mb-2">
            {renderStars(Number(product.rating))}
            <span className="text-dark opacity-75 ms-2 fs-6">({product.reviews} reviews)</span>
          </div>
          <p className="text-dark opacity-75 flex-grow-1 lh-base mb-4">{product.desc || 'No description available.'}</p>
          <div className="pt-3 border-top">
            <button className="btn btn-brand-dark w-100 py-3 fs-6 fw-bold rounded-3" onClick={() => onAddToCart(product)}>
              <i className="bi bi-cart-plus me-2"></i>Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}