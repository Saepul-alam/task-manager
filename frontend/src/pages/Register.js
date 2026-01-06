import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/api';
import './css/Register.css';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/register', { email, password });
      alert('Register successful! Please login.');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="register-page">

      {/* HEADER */}
      <header className="register-header">
        <h2>TaskManager</h2>
        <Link to="/">Home</Link>
      </header>

      {/* REGISTER CARD */}
      <div className="register-container">
        <div className="register-card">
          <h2>Create Account 🚀</h2>
          <p>Daftar untuk mulai mengelola tugasmu</p>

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

            <button type="submit">Register</button>
          </form>

          <span>
            Sudah punya akun? <Link to="/login">Login</Link>
          </span>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="register-footer">
        © 2026 TaskManager. All rights reserved.
      </footer>

    </div>
  );
}
