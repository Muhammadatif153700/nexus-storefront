import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login logic
    if (email && password) {
      alert(`Logged in successfully as ${email}!`);
      navigate('/'); // Redirect back to home
    } else {
      alert('Please fill in all fields.');
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow-lg border-0 rounded-4 p-5" style={{ maxWidth: '400px', width: '100%' }}>
        
        {/* Logo */}
        <div className="text-center mb-4">
          <span className="p-2 rounded-3 btn-brand-dark text-white fs-4 d-inline-flex align-items-center justify-content-center mb-3" style={{width: '50px', height: '50px'}}>
            <i className="bi bi-lightning-charge-fill"></i>
          </span>
          <h2 className="fw-bold text-dark">Welcome Back</h2>
          <p className="text-muted small">Sign in to your NEXUS account</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label small fw-semibold">Email Address</label>
            <input 
              type="email" 
              className="form-control" 
              placeholder="you@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          
          <div className="mb-4">
            <label className="form-label small fw-semibold">Password</label>
            <input 
              type="password" 
              className="form-control" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <button type="submit" className="btn btn-brand-dark w-100 py-3 fw-bold rounded-3 mb-3">
            Log In
          </button>
        </form>

        <div className="text-center mt-2">
          <Link to="/" className="text-decoration-none small text-muted hover-dark">
            <i className="bi bi-arrow-left me-1"></i> Back to Store
          </Link>
        </div>

      </div>
    </div>
  );
}