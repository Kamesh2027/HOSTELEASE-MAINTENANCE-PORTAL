import React from "react";

export default function MenuList({ menu }) {
  return (
    <div className="card">
      <h3>Weekly Meal Menu</h3>
      <table className="table" style={{ marginTop:12 }}>
        <thead>
          <tr><th>Day</th><th>Breakfast</th><th>Lunch</th><th>Dinner</th></tr>
        </thead>
        <tbody>
          {menu.map(m => (
            <tr key={m._id}>
              <td>{m.day}</td>
              <td>{(m.breakfast||[]).join(", ")}</td>
              <td>{(m.lunch||[]).join(", ")}</td>
              <td>{(m.dinner||[]).join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
