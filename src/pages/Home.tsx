import { useState, useEffect } from 'react';
import { Users, DollarSign, BookOpen, TrendingUp } from 'lucide-react';
import './Pages.css';

export default function Home() {
  const [stats, setStats] = useState({
    totalReservations: 0,
    totalRevenue: 0,
    totalClients: 0,
    totalServices: 0,
  });

  useEffect(() => {
    // Učitaj statistiku
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      // Privremeno - trebam da povežem sa pravim servisima
      setStats({
        totalReservations: 0,
        totalRevenue: 0,
        totalClients: 0,
        totalServices: 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  return (
    <div className="page">
      <h1>Početna Stranica</h1>
      <p className="page-subtitle">Upravljanje igraonicom</p>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e74c3c' }}>
            <BookOpen size={24} color="white" />
          </div>
          <div className="stat-content">
            <div className="stat-label">Prošle Dane</div>
            <div className="stat-value">{stats.totalReservations}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#3498db' }}>
            <DollarSign size={24} color="white" />
          </div>
          <div className="stat-content">
            <div className="stat-label">Dnevni Prihod</div>
            <div className="stat-value">0.00 KM</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#f39c12' }}>
            <TrendingUp size={24} color="white" />
          </div>
          <div className="stat-content">
            <div className="stat-label">Sve Prošlave</div>
            <div className="stat-value">{stats.totalServices}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#27ae60' }}>
            <Users size={24} color="white" />
          </div>
          <div className="stat-content">
            <div className="stat-label">Ukupno u sistemu</div>
            <div className="stat-value">{stats.totalClients}</div>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Brze Akcije</h2>
        <div className="actions-grid">
          <button className="action-btn" style={{ backgroundColor: '#e74c3c' }}>
            <BookOpen size={20} />
            <span>Kreiraj Ponudu</span>
          </button>
          <button className="action-btn" style={{ backgroundColor: '#27ae60' }}>
            <Users size={20} />
            <span>Pregled svih Rezervacija</span>
          </button>
        </div>
      </div>
    </div>
  );
}
