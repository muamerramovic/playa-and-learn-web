import { useState } from 'react';
import { TrendingUp, Plus, Trash2 } from 'lucide-react';
import { useFinance } from '../hooks/useFinance';
import './Pages.css';

export default function Finance() {
  const { reports, addReport, deleteReport, getTotalIncome, getTotalExpense } = useFinance();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    amount: 0,
    type: 'income' as const,
    category: '',
  });

  const handleAddReport = () => {
    if (formData.description && formData.amount > 0) {
      addReport(formData);
      setFormData({
        date: new Date().toISOString().split('T')[0],
        description: '',
        amount: 0,
        type: 'income',
        category: '',
      });
      setShowForm(false);
    }
  };

  const handleDeleteReport = (id: string) => {
    if (confirm('Jeste li sigurni da želite obrisati ovaj izvještaj?')) {
      deleteReport(id);
    }
  };

  const totalIncome = getTotalIncome();
  const totalExpense = getTotalExpense();

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h1>Financije</h1>
          <p className="page-subtitle">Pregled prihoda i rashoda</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={16} style={{ marginRight: '5px' }} />
          Dodaj Izvještaj
        </button>
      </div>

      {showForm && (
        <div style={{ background: 'white', borderRadius: '8px', padding: '20px', marginBottom: '20px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
          <h2 style={{ margin: '0 0 15px 0', fontSize: '18px', color: '#333' }}>Novi Izvještaj</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div className="form-group">
              <label>Datum</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Tip</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
              >
                <option value="income">Prihod</option>
                <option value="expense">Rashod</option>
              </select>
            </div>
            <div className="form-group">
              <label>Opis</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Opis"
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
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
            <button className="btn btn-primary" onClick={handleAddReport}>Dodaj Izvještaj</button>
            <button className="btn btn-secondary" onClick={() => setShowForm(false)}>Otkaži</button>
          </div>
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#27ae60' }}>
            <TrendingUp size={24} color="white" />
          </div>
          <div className="stat-content">
            <div className="stat-label">Ukupan Prihod</div>
            <div className="stat-value">{totalIncome.toFixed(2)} KM</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e74c3c' }}>
            <TrendingUp size={24} color="white" style={{ transform: 'rotate(180deg)' }} />
          </div>
          <div className="stat-content">
            <div className="stat-label">Ukupni Rashodi</div>
            <div className="stat-value">{totalExpense.toFixed(2)} KM</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#3498db' }}>
            <TrendingUp size={24} color="white" />
          </div>
          <div className="stat-content">
            <div className="stat-label">Neto Dobit</div>
            <div className="stat-value">{(totalIncome - totalExpense).toFixed(2)} KM</div>
          </div>
        </div>
      </div>

      <div style={{ background: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
        <h2 style={{ margin: '0 0 15px 0', fontSize: '18px', color: '#333' }}>Izvještaji</h2>
        
        {reports.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📊</div>
            <div className="empty-state-title">Nema Izvještaja</div>
            <div className="empty-state-text">Nema dostupnih finansijskih izvještaja</div>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Datum</th>
                  <th>Opis</th>
                  <th>Tip</th>
                  <th>Iznos</th>
                  <th>Akcije</th>
                </tr>
              </thead>
              <tbody>
                {reports.map(report => (
                  <tr key={report.id}>
                    <td>{report.date}</td>
                    <td>{report.description}</td>
                    <td>
                      <span style={{
                        backgroundColor: report.type === 'income' ? '#27ae60' : '#e74c3c',
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {report.type === 'income' ? 'Prihod' : 'Rashod'}
                      </span>
                    </td>
                    <td>{report.amount.toFixed(2)} KM</td>
                    <td>
                      <button className="btn btn-secondary" onClick={() => handleDeleteReport(report.id)}>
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
    </div>
  );
}
