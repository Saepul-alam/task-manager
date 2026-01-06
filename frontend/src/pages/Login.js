import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/api';
import './css/Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.access_token);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.error || 'Invalid credentials');
    }
  };

  return (
    <div className="login-page">

      {/* HEADER */}
      <header className="login-header">
        <h2>TaskManager</h2>
        <Link to="/">Home</Link>
      </header>

      {/* LOGIN CARD */}
      <div className="login-container">
        <div className="login-card">
          <h2>Welcome Back 👋</h2>
          <p>Silakan login untuk melanjutkan</p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>

          <span>
            Belum punya akun? <Link to="/register">Register</Link>
          </span>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="login-footer">
        © 2026 TaskManager. All rights reserved.
      </footer>

    </div>
  );
}
