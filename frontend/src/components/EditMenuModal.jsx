import React, { useState } from "react";

const EditMenuModal = ({ open, onClose, menu, onSave }) => {
  const [breakfast, setBreakfast] = useState(menu.breakfast || "");
  const [lunch, setLunch] = useState(menu.lunch || "");
  const [dinner, setDinner] = useState(menu.dinner || "");

  if (!open) return null;

  const handleSave = () => {
    onSave({ breakfast, lunch, dinner });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Edit Menu</h2>
        <label>Breakfast</label>
        <input value={breakfast} onChange={e => setBreakfast(e.target.value)} />
        <label>Lunch</label>
        <input value={lunch} onChange={e => setLunch(e.target.value)} />
        <label>Dinner</label>
        <input value={dinner} onChange={e => setDinner(e.target.value)} />
        <div style={{ marginTop: 16 }}>
          <button onClick={handleSave}>Save</button>
          <button onClick={onClose} style={{ marginLeft: 8 }}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default EditMenuModal;
