import React from "react";

export default function LaundryList({ laundry, onUpdateStatus, isAdmin }) {
  return (
    <div className="card">
      <h3>Laundry Requests</h3>
      <table className="table" style={{ marginTop:12 }}>
        <thead><tr><th>Student</th><th>Items</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          {laundry.map(l => (
            <tr key={l._id}>
              <td>{l.student?.name || "—"}</td>
              <td>{l.items}</td>
              <td><span className={`badge ${l.status}`}>{l.status}</span></td>
              <td>
                {isAdmin ? (
                  <select value={l.status} onChange={e => onUpdateStatus(l._id, e.target.value)}>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                  </select>
                ) : l.status}
              </td>
            </tr>
          ))}
          {laundry.length === 0 && <tr><td colSpan="4">No laundry requests</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
