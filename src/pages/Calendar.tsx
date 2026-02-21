import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Pages.css';

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const monthName = currentDate.toLocaleDateString('sr-RS', { month: 'long', year: 'numeric' });
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  return (
    <div className="page">
      <h1>Kalendar</h1>
      <p className="page-subtitle">Pregled rezervacija po danima</p>

      <div style={{ background: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <button className="btn btn-secondary" onClick={previousMonth}>
            <ChevronLeft size={16} />
          </button>
          <h2 style={{ margin: 0, fontSize: '18px', color: '#333', textTransform: 'capitalize' }}>
            {monthName}
          </h2>
          <button className="btn btn-secondary" onClick={nextMonth}>
            <ChevronRight size={16} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px', marginBottom: '20px' }}>
          {['Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub', 'Ned'].map(day => (
            <div key={day} style={{ textAlign: 'center', fontWeight: '600', color: '#999', fontSize: '12px', padding: '10px 0' }}>
              {day}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px' }}>
          {days.map((day, index) => (
            <div
              key={index}
              style={{
                padding: '15px',
                border: '1px solid #e0e0e0',
                borderRadius: '4px',
                textAlign: 'center',
                backgroundColor: day ? '#fff' : '#f9f9f9',
                color: day ? '#333' : '#ccc',
                cursor: day ? 'pointer' : 'default',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                if (day) {
                  (e.currentTarget as HTMLDivElement).style.backgroundColor = '#f0f0f0';
                }
              }}
              onMouseLeave={(e) => {
                if (day) {
                  (e.currentTarget as HTMLDivElement).style.backgroundColor = '#fff';
                }
              }}
            >
              {day}
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '30px', background: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
        <h2 style={{ margin: '0 0 15px 0', fontSize: '18px', color: '#333' }}>Rezervacije za Danas</h2>
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <div className="empty-state-title">Nema Rezervacija</div>
          <div className="empty-state-text">Nema rezervacija za današnji dan</div>
        </div>
      </div>
    </div>
  );
}
