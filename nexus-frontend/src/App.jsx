import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './components/ProductCard';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  
  // State for the Add Product Form
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: 'audio', image: '', desc: '' });

  // State for the Cart Offcanvas
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    fetch('http://localhost:3000/products')
      .then(res => res.json())
      .then(data => setProducts(data.data))
      .catch(err => console.error("Error fetching products:", err));
  };

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  const handleAddProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3000/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });
      if (response.ok) {
        setShowAddModal(false);
        setNewProduct({ name: '', price: '', category: 'audio', image: '', desc: '' }); // Reset form
        fetchProducts(); // Refresh list
      }
    } catch (error) {
      alert("Error adding product");
    }
  };

  const checkout = () => {
    if (cart.length === 0) return alert("Your cart is empty!");
    const total = cart.reduce((sum, item) => sum + (Number(item.price) * item.qty), 0);
    alert(`Order Placed Successfully!\nTotal Paid: $${total.toFixed(2)}`);
    setCart([]); // Clear cart
    setShowCart(false); // Close cart
  };

  const audioProducts = products.filter(p => p.category === 'audio');
  const wearableProducts = products.filter(p => p.category === 'wearables');
  const accessoryProducts = products.filter(p => p.category === 'accessories');

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + (Number(item.price) * item.qty), 0);

  return (
    <div className="d-flex flex-column min-vh-100 bg-white position-relative">
      
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light navbar-custom sticky-top py-3">
        <div className="container">
          <Link className="navbar-brand fw-bold fs-3 d-flex align-items-center gap-2" to="/">
            <span className="p-2 rounded-3 btn-brand-dark text-white fs-5 d-flex align-items-center justify-content-center" style={{width: '38px', height: '38px'}}>
              <i className="bi bi-lightning-charge-fill"></i>
            </span>
            <span className="tracking-tight text-dark">NEXUS</span>
          </Link>

          <div className="collapse navbar-collapse show">
            <ul className="navbar-nav me-auto ms-lg-4 fw-semibold">
              <li className="nav-item"><a className="nav-link text-dark active px-3" href="#catalog">Catalog</a></li>
              <li className="nav-item"><a className="nav-link text-dark px-3" href="#reviews">Reviews</a></li>
              <li className="nav-item">
                <button className="nav-link text-dark px-3 fw-semibold btn btn-link text-decoration-none" onClick={() => setShowAddModal(true)}>
                  <i className="bi bi-plus-circle me-1 text-dark"></i> Add Product
                </button>
              </li>
            </ul>

            <div className="d-flex align-items-center gap-2 mt-3 mt-lg-0">
              <button className="btn btn-nav-action px-3 py-2 rounded-pill fw-semibold small d-flex align-items-center gap-2 position-relative" onClick={() => setShowCart(true)}>
                <i className="bi bi-cart3 fs-6"></i>
                <span>Cart</span>
                <span className="badge rounded-pill bg-dark text-white cart-count-badge">{cartCount}</span>
              </button>

              <Link to="/login" className="btn btn-brand-dark px-3 py-2 rounded-pill fw-semibold small d-flex align-items-center gap-2 text-decoration-none">
                <i className="bi bi-person-circle fs-6"></i>
                <span>Account</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section-full d-flex align-items-center">
        <div className="container py-4">
          <div className="row align-items-center">
            <div className="col-lg-8 col-xl-7">
              <span className="badge bg-white text-dark px-3 py-2 rounded-pill fw-medium mb-3">Minimalist Audio & Workstations</span>
              <h1 className="display-3 fw-bold lh-sm mb-3">Crafted Precision For Modern Desks</h1>
              <p className="lead opacity-90 mb-4 fs-4">Discover studio-grade sound and workstation equipment built with sleek aesthetic simplicity.</p>
              <div className="d-flex flex-wrap gap-3">
                <a href="#catalog" className="btn btn-hero-light btn-lg px-4 py-3 fw-bold fs-6 rounded-pill text-decoration-none">Explore Catalog</a>
                <button className="btn btn-hero-outline btn-lg px-4 py-3 fw-bold fs-6 rounded-pill" onClick={() => setShowAddModal(true)}>+ Add Product</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog */}
      <section id="catalog" className="py-5 bg-white">
        <div className="container py-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-3">
            <div>
              <span className="text-uppercase fw-bold text-dark opacity-75 small tracking-wider">Storefront</span>
              <h2 className="fw-bold text-dark mb-1 fs-1">Product Catalog</h2>
              <p className="text-dark opacity-75 fs-5 mb-0">Browse by category — each row scrolls horizontally.</p>
            </div>
            <button className="btn btn-brand-dark fw-bold rounded-pill px-4 py-3 d-flex align-items-center gap-2" onClick={() => setShowAddModal(true)}>
              <i className="bi bi-plus-lg"></i> Add New Product
            </button>
          </div>

          {/* Audio */}
          <div className="mb-5">
            <div className="category-header"><h3>Audio Tech</h3><span>Studio-grade sound · Scroll →</span></div>
            <div className="horizontal-scroll-row">
              {audioProducts.map(p => <ProductCard key={p.id} product={p} onAddToCart={addToCart} />)}
            </div>
          </div>

          {/* Wearables */}
          <div className="mb-5">
            <div className="category-header"><h3>Wearables</h3><span>Smart & stylish · Scroll →</span></div>
            <div className="horizontal-scroll-row">
              {wearableProducts.map(p => <ProductCard key={p.id} product={p} onAddToCart={addToCart} />)}
            </div>
          </div>

          {/* Accessories */}
          <div className="mb-5">
            <div className="category-header"><h3>Accessories</h3><span>Desk essentials · Scroll →</span></div>
            <div className="horizontal-scroll-row">
              {accessoryProducts.map(p => <ProductCard key={p.id} product={p} onAddToCart={addToCart} />)}
            </div>
          </div>

        </div>
      </section>

      {/* --- MODALS & OVERLAYS (React Version) --- */}
      
      {/* 1. Add Product Modal */}
      {showAddModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-header border-bottom p-4">
                <div>
                  <h4 className="modal-title fw-bold text-dark mb-1">Add New Product</h4>
                  <p className="text-muted small mb-0">Send a POST request to NestJS API</p>
                </div>
                <button type="button" className="btn-close" onClick={() => setShowAddModal(false)}></button>
              </div>
              <div className="modal-body p-4">
                <form onSubmit={handleAddProductSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-dark">Item Title</label>
                      <input type="text" className="form-control" placeholder="e.g. Studio Headphones" required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-dark">Price ($ USD)</label>
                      <input type="number" step="0.01" min="0" className="form-control" placeholder="199.99" required value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-dark">Category</label>
                      <select className="form-select" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}>
                        <option value="audio">Audio Tech</option>
                        <option value="wearables">Wearables</option>
                        <option value="accessories">Accessories</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-dark">Image URL</label>
                      <input type="url" className="form-control" placeholder="https://images.unsplash.com/..." required value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold text-dark">Description</label>
                      <textarea className="form-control" rows="3" placeholder="Enter short product description..." value={newProduct.desc} onChange={e => setNewProduct({...newProduct, desc: e.target.value})}></textarea>
                    </div>
                    <div className="col-12 mt-4 d-flex gap-2">
                      <button type="button" className="btn btn-outline-secondary w-50 py-2.5 fw-bold rounded-3" onClick={() => setShowAddModal(false)}>Cancel</button>
                      <button type="submit" className="btn btn-brand-dark w-50 py-2.5 fw-bold rounded-3">Publish Product</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Cart Offcanvas */}
      {showCart && (
        <>
          <div className="offcanvas-backdrop fade show" onClick={() => setShowCart(false)}></div>
          <div className="offcanvas offcanvas-end show d-block" tabIndex="-1" style={{ visibility: 'visible' }}>
            <div className="offcanvas-header border-bottom p-4">
              <h5 className="offcanvas-title fw-bold text-dark"><i className="bi bi-cart3 me-2"></i> Your Shopping Cart</h5>
              <button type="button" className="btn-close" onClick={() => setShowCart(false)}></button>
            </div>
            <div className="offcanvas-body d-flex flex-column p-4">
              <div className="flex-grow-1">
                {cart.length === 0 ? (
                  <div className="empty-cart-msg text-center p-4 text-muted">
                    <i className="bi bi-cart-x fs-1 mb-3 d-block"></i>
                    <p className="mb-0">Your cart is currently empty.</p>
                  </div>
                ) : (
                  cart.map((item, index) => (
                    <div key={index} className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-3">
                      <img src={item.image} style={{ width: '50px', height: '50px', objectFit: 'cover' }} className="rounded me-3" alt={item.name} />
                      <div className="flex-grow-1">
                        <h6 className="fw-bold mb-0 small text-dark">{item.name}</h6>
                        <span className="text-muted small">${Number(item.price).toFixed(2)} x {item.qty}</span>
                      </div>
                      <div className="fw-bold small">${(Number(item.price) * item.qty).toFixed(2)}</div>
                    </div>
                  ))
                )}
              </div>
              <div className="border-top pt-3 mt-auto">
                <div className="d-flex justify-content-between fw-bold fs-5 mb-3">
                  <span>Subtotal:</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <button className="btn btn-brand-dark w-100 py-3 fw-bold rounded-3" onClick={checkout}>Proceed to Checkout</button>
              </div>
            </div>
          </div>
        </>
      )}

    </div>
  );
}

export default App;