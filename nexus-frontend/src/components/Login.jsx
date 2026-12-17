import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const endpoint = isSignup ? 'signup' : 'login';
    const payload = isSignup ? { name, email, password } : { email, password };

    try {
      const response = await fetch(`http://localhost:3000/auth/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      localStorage.setItem('nexus_user', JSON.stringify(data));
      alert(isSignup ? 'Account created! You are now logged in.' : `Welcome back, ${data.email}!`);
      navigate('/');
      window.location.reload();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 hero-section-full">
      <div 
        className="card border-0 shadow-lg rounded-4 p-5" 
        style={{ maxWidth: '430px', width: '100%', backgroundColor: '#ffffff' }}
      >
        
        {/* Clickable Logo to go back to store */}
        <div className="text-center mb-4">
          <Link to="/" className="text-decoration-none d-inline-flex flex-column align-items-center">
            <span 
              className="p-2 rounded-3 btn-brand-dark text-white fs-4 d-inline-flex align-items-center justify-content-center mb-3" 
              style={{ width: '50px', height: '50px' }}
            >
              <i className="bi bi-lightning-charge-fill"></i>
            </span>
            <span className="fw-bold fs-3 text-dark tracking-tight">NEXUS</span>
          </Link>
          <h2 className="fw-bold text-dark mt-3 mb-1">{isSignup ? 'Create Account' : 'Welcome Back'}</h2>
          <p className="text-muted small mb-0">
            {isSignup ? 'Sign up for a new NEXUS account' : 'Sign in to your NEXUS account'}
          </p>
        </div>

        {error && <div className="alert alert-danger py-2 small">{error}</div>}

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <div className="mb-3">
              <label className="form-label small fw-semibold text-dark">Full Name</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Ali Khan" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required 
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label small fw-semibold text-dark">Email Address</label>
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
            <label className="form-label small fw-semibold text-dark">Password</label>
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
            {isSignup ? 'Sign Up' : 'Log In'}
          </button>
        </form>

        <div className="text-center">
          <button 
            type="button" 
            className="btn btn-link text-decoration-none small text-dark fw-semibold"
            onClick={() => { setIsSignup(!isSignup); setError(''); }}
          >
            {isSignup ? 'Already have an account? Log In' : "Don't have an account? Sign Up"}
          </button>
        </div>

      </div>
    </div>
  );
}