import { useState } from 'react';
import { Save, AlertCircle } from 'lucide-react';
import './Pages.css';

export default function Settings() {
  const [settings, setSettings] = useState({
    appName: 'Igraonica Kona',
    businessName: 'Igraonica Kona',
    email: '',
    phone: '',
    address: '',
    workingHoursStart: '09:00',
    workingHoursEnd: '22:00',
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: value
    }));
    setSaved(false);
  };

  const handleSave = async () => {
    try {
      // Trebam da povežem sa pravim servisom
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  return (
    <div className="page">
      <h1>Postavke</h1>
      <p className="page-subtitle">Upravljanje postavkama aplikacije</p>

      <div style={{ maxWidth: '600px', background: 'white', borderRadius: '8px', padding: '30px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
        {saved && (
          <div style={{
            backgroundColor: '#d4edda',
            border: '1px solid #c3e6cb',
            color: '#155724',
            padding: '12px 15px',
            borderRadius: '4px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <AlertCircle size={16} />
            <span>Postavke su uspješno sačuvane!</span>
          </div>
        )}

        <div className="form-group">
          <label>Naziv Aplikacije</label>
          <input
            type="text"
            name="appName"
            value={settings.appName}
            onChange={handleChange}
            placeholder="Naziv aplikacije"
          />
        </div>

        <div className="form-group">
          <label>Naziv Posla</label>
          <input
            type="text"
            name="businessName"
            value={settings.businessName}
            onChange={handleChange}
            placeholder="Naziv vašeg posla"
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={settings.email}
            onChange={handleChange}
            placeholder="vasa@email.com"
          />
        </div>

        <div className="form-group">
          <label>Telefon</label>
          <input
            type="tel"
            name="phone"
            value={settings.phone}
            onChange={handleChange}
            placeholder="+387 XX XXX XXXX"
          />
        </div>

        <div className="form-group">
          <label>Adresa</label>
          <input
            type="text"
            name="address"
            value={settings.address}
            onChange={handleChange}
            placeholder="Vaša adresa"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div className="form-group">
            <label>Vrijeme Otvaranja</label>
            <input
              type="time"
              name="workingHoursStart"
              value={settings.workingHoursStart}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Vrijeme Zatvaranja</label>
            <input
              type="time"
              name="workingHoursEnd"
              value={settings.workingHoursEnd}
              onChange={handleChange}
            />
          </div>
        </div>

        <button className="btn btn-primary" onClick={handleSave} style={{ width: '100%', marginTop: '20px' }}>
          <Save size={16} style={{ marginRight: '8px' }} />
          Sačuvaj Postavke
        </button>
      </div>

      <div style={{ marginTop: '40px', background: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
        <h2 style={{ margin: '0 0 15px 0', fontSize: '18px', color: '#333' }}>O Aplikaciji</h2>
        <div style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>
          <p><strong>Verzija:</strong> 1.0.0</p>
          <p><strong>Razvojni Tim:</strong> Igraonica Kona</p>
          <p><strong>Tehnologija:</strong> React + TypeScript</p>
        </div>
      </div>
    </div>
  );
}
