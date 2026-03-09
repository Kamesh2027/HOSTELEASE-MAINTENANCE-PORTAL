import React from 'react';
const mealTypes = ['Breakfast', 'Lunch', 'Dinner'];

const MenuCard = ({ day, menu, onEdit, editable, image }) => {
  return (
    <div className="menu-card" style={{ position: 'relative', background: '#fff', color: '#222', padding: 0, borderRadius: '16px', boxShadow: '0 2px 8px rgba(80,120,200,0.08)', overflow: 'hidden', minWidth: 240, maxWidth: 280 }}>
      <div style={{ position: 'relative', width: '100%', height: 180, overflow: 'hidden' }}>
        <img src={image} alt={day} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(34,49,58,0.35)' }} />
        <h3 style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100%', textAlign: 'center', color: '#fff', fontSize: 28, fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,0.18)' }}>{day}</h3>
      </div>
      <div style={{ padding: '18px 16px 12px 16px' }}>
        {mealTypes.map((meal) => (
          <div key={meal} className="meal-section" style={{ marginBottom: 10 }}>
            <strong style={{ color: '#4aa3ff', fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.5 }}>{meal}</strong>
            <span style={{ color: menu[meal] ? '#222' : '#aaa', fontWeight: menu[meal] ? 600 : 400, fontSize: 15, marginLeft: 8 }}>{menu[meal] || 'Not set'}</span>
            {menu[meal] && <span style={{ marginLeft: 6, color: '#4aa3ff', fontSize: 16 }}>✔</span>}
            {!menu[meal] && <span style={{ marginLeft: 6, color: '#ccc', fontSize: 16 }}>○</span>}
          </div>
        ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', paddingBottom: 16 }}>
        {editable && (
          <button className="edit-menu-btn" onClick={onEdit} style={{ marginTop: 10, width: 'auto', background: '#f7f8fa', color: '#2a5d9f', border: 'none', borderRadius: 8, padding: '10px 24px', fontWeight: 600, fontSize: 16, boxShadow: '0 1px 4px rgba(80,120,200,0.08)' }}>Edit Menu</button>
        )}
      </div>
    </div>
  );
};

export default MenuCard;
