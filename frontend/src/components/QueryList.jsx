import React, { useState } from "react";
import QueryCard from "./QueryCard";

const categories = ["Maintenance Issue", "Food Related", "Facilities", "Other"];

export default function QueryList({ queries, onUpdateStatus, isAdmin, onRespond, onView, onDelete }) {
  const [filter, setFilter] = useState("");
  const filteredQueries = filter ? queries.filter(q => q.category === filter) : queries;
  return (
    <div className="query-list">
      <h3>Queries</h3>
      <div style={{ marginBottom: 16 }}>
        <select value={filter} onChange={e => setFilter(e.target.value)} style={{ padding: 8, borderRadius: 6, fontSize: 15, width: 180 }}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="query-cards">
        {filteredQueries.length === 0 ? (
          <div className="no-queries">No queries found.</div>
        ) : (
          filteredQueries.map(q => (
            <QueryCard
              key={q._id}
              query={q}
              isAdmin={isAdmin}
              onUpdateStatus={onUpdateStatus}
              onRespond={onRespond}
              onView={onView}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}
