import React from "react";

export default function QueryCard({ query, isAdmin, onUpdateStatus, onRespond, onView, onDelete }) {
  // Example avatar fallback
  const avatar = query.student?.avatar || `https://ui-avatars.com/api/?name=${query.student?.name || 'User'}&background=4aa3ff&color=fff`;
  // Status badge color
  const statusColors = {
    "pending": "#f1c40f",
    "in-progress": "#3498db",
    "resolved": "#2ecc40",
    "complaint": "#e74c3c",
    "maintenance": "#ff9800",
    "general": "#4aa3ff"
  };
  return (
    <div className="query-card">
      <div className="query-avatar">
        <img src={avatar} alt="avatar" />
      </div>
      <div className="query-main">
        <div className="query-header">
          <span className="query-name">{query.student?.name || "—"}</span>
          <span className="query-type" style={{ background: statusColors[query.category?.toLowerCase()] || '#ffeb3b', color: '#222', fontWeight: 'bold', borderRadius: 6, padding: '2px 10px', fontSize: 15 }}>{query.category}</span>
          <span className="query-time">{query.time || ""}</span>
        </div>
        <div className="query-subject">{query.subject}</div>
        <div className="query-desc">{query.description}</div>
        {query.response && !isAdmin && (
          <div className="query-response" style={{ marginTop: 8, background: '#e8f5e9', borderRadius: 6, padding: '8px 12px', color: '#222', fontWeight: 500 }}>
            <b>Admin Response:</b> {query.response}
          </div>
        )}
        <div className="query-meta">
          <span>Room: {query.roomNumber || query.room || "—"}</span>
        </div>
      </div>
      <div className="query-actions">
        <span className="query-status" style={{ background: statusColors[query.status?.toLowerCase()] || '#eee' }}>{query.status}</span>
        {isAdmin && (
          <>
            <button className="query-btn" onClick={() => onRespond(query)}>Respond</button>
            <button className="query-btn" onClick={() => onView(query)}>View</button>
            <button className="query-btn" style={{ background: '#e74c3c', color: '#fff', marginLeft: 6 }} onClick={() => onDelete(query._id)}>Delete</button>
            <select value={query.status} onChange={e => onUpdateStatus(query._id, e.target.value)}>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </>
        )}
        {!isAdmin && (
          <button className="query-btn" onClick={() => onView(query)}>View</button>
        )}
      </div>
    </div>
  );
}
