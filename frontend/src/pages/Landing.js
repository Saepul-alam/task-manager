import { Link } from 'react-router-dom';
import './css/Landing.css';

export default function Landing() {
  return (
    <div className="landing-container">

      {/* HEADER */}
      <header className="header">
        <h2 className="logo">TaskManager</h2>
        <nav>
          <Link to="/login">Login</Link>
          <Link to="/register" className="btn-register">Register</Link>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h1>Kelola Tugasmu Lebih Mudah</h1>
          <p>
            Task Manager membantu kamu mengatur pekerjaan,
            deadline, dan produktivitas dalam satu platform.
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="btn-primary">Mulai Sekarang</Link>
            <Link to="/login" className="btn-secondary">Login</Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/906/906334.png"
            alt="Task Illustration"
          />
        </div>
      </section>

      {/* FEATURES / BERITA */}
      <section className="features">
        <h2>Fitur Unggulan</h2>
        <div className="feature-cards">

          <div className="card">
            <h3>📋 Manajemen Tugas</h3>
            <p>Atur tugas harian dengan mudah dan terstruktur.</p>
          </div>

          <div className="card">
            <h3>⏰ Pengingat Deadline</h3>
            <p>Jangan sampai melewatkan tugas pentingmu.</p>
          </div>

          <div className="card">
            <h3>📊 Monitoring Progress</h3>
            <p>Lihat perkembangan tugas secara real-time.</p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 TaskManager. All rights reserved.</p>
      </footer>

    </div>
  );
}
