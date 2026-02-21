import { useState } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { useReservations } from '../hooks/useReservations';
import './Pages.css';

export default function Reservations() {
  const { reservations, addReservation, deleteReservation } = useReservations();
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    clientName: '',
    date: '',
    time: '',
    duration: 60,
    status: 'pending' as const,
    amount: 0,
  });

  const handleAddReservation = () => {
    if (formData.clientName && formData.date && formData.time) {
      addReservation(formData);
      setFormData({
        clientName: '',
        date: '',
        time: '',
        duration: 60,
        status: 'pending',
        amount: 0,
      });
      setShowForm(false);
    }
  };

  const handleDeleteReservation = (id: string) => {
    if (confirm('Jeste li sigurni da želite obrisati ovu rezervaciju?')) {
      deleteReservation(id);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return '#27ae60';
      case 'pending':
        return '#f39c12';
      case 'completed':
        return '#3498db';
      case 'cancelled':
        return '#e74c3c';
      default:
        return '#999';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Potvrđeno';
      case 'pending':
        return 'Čekanje';
      case 'completed':
        return 'Završeno';
      case 'cancelled':
        return 'Otkazano';
      default:
        return status;
    }
  };

  const filteredReservations = reservations.filter(r =>
    r.clientName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1>Rezervacije</h1>
          <p className="page-subtitle">Upravljanje rezervacijama</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={16} style={{ marginRight: '5px' }} />
          Nova Rezervacija
        </button>
      </div>

      {showForm && (
        <div style={{ background: 'white', borderRadius: '8px', padding: '20px', marginBottom: '20px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
          <h2 style={{ margin: '0 0 15px 0', fontSize: '18px', color: '#333' }}>Nova Rezervacija</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div className="form-group">
              <label>Ime Klijenta</label>
              <input
                type="text"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                placeholder="Ime klijenta"
              />
            </div>
            <div className="form-group">
              <label>Datum</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Vrijeme</label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Trajanje (min)</label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
              />
            </div>
            <div className="form-group">
              <label>Iznos (KM)</label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
              />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              >
                <option value="pending">Čekanje</option>
                <option value="confirmed">Potvrđeno</option>
                <option value="completed">Završeno</option>
                <option value="cancelled">Otkazano</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
            <button className="btn btn-primary" onClick={handleAddReservation}>Dodaj Rezervaciju</button>
            <button className="btn btn-secondary" onClick={() => setShowForm(false)}>Otkaži</button>
          </div>
        </div>
      )}

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '10px', top: '12px', color: '#999' }} />
          <input
            type="text"
            placeholder="Pretraži po imenu klijenta..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '35px' }}
          />
        </div>
      </div>

      {filteredReservations.length === 0 ? (
        <div className="table-container">
          <div className="empty-state">
            <div className="empty-state-icon">📅</div>
            <div className="empty-state-title">Nema Rezervacija</div>
            <div className="empty-state-text">Počni sa kreiranjem prve rezervacije</div>
          </div>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Klijent</th>
                <th>Datum</th>
                <th>Vrijeme</th>
                <th>Trajanje</th>
                <th>Status</th>
                <th>Iznos</th>
                <th>Akcije</th>
              </tr>
            </thead>
            <tbody>
              {filteredReservations.map(reservation => (
                <tr key={reservation.id}>
                  <td>{reservation.clientName}</td>
                  <td>{reservation.date}</td>
                  <td>{reservation.time}</td>
                  <td>{reservation.duration} min</td>
                  <td>
                    <span style={{
                      backgroundColor: getStatusColor(reservation.status),
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {getStatusLabel(reservation.status)}
                    </span>
                  </td>
                  <td>{reservation.amount.toFixed(2)} KM</td>
                  <td>
                    <button className="btn btn-secondary" style={{ marginRight: '5px' }}>
                      <Edit size={14} />
                    </button>
                    <button className="btn btn-secondary" onClick={() => handleDeleteReservation(reservation.id)}>
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
