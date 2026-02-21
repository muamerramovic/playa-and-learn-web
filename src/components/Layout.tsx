import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Calendar, BarChart3, Settings, BookOpen } from 'lucide-react';
import './Layout.css';

export default function Layout() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="navbar-brand">
          <h1>Igraonica Kona</h1>
        </div>
        <div className="navbar-menu">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            <Home size={20} />
            <span>Početak</span>
          </Link>
          <Link to="/reservations" className={`nav-link ${isActive('/reservations') ? 'active' : ''}`}>
            <BookOpen size={20} />
            <span>Rezervacije</span>
          </Link>
          <Link to="/calendar" className={`nav-link ${isActive('/calendar') ? 'active' : ''}`}>
            <Calendar size={20} />
            <span>Kalendar</span>
          </Link>
          <Link to="/finance" className={`nav-link ${isActive('/finance') ? 'active' : ''}`}>
            <BarChart3 size={20} />
            <span>Financije</span>
          </Link>
          <Link to="/settings" className={`nav-link ${isActive('/settings') ? 'active' : ''}`}>
            <Settings size={20} />
            <span>Postavke</span>
          </Link>
        </div>
      </nav>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
