import React, { useState } from "react";

const statusStyles = {
  pending: { background: '#ffe5b2', color: '#b57d29' },
  'in progress': { background: '#cce6ff', color: '#2a5d9f' },
  'ready for pickup': { background: '#d4f7e7', color: '#218c5b' },
  completed: { background: '#e6e6e6', color: '#888' },
};

const statusLabels = {
  pending: 'Pending Receipt',
  'in progress': 'In Progress',
  'ready for pickup': 'Ready for Pickup',
  completed: 'Pickup Completed',
};

const statusOrder = ['all', 'pending', 'in progress', 'ready for pickup', 'completed'];

export default function LaundryList({ laundry, onUpdateStatus, isAdmin }) {
  const [filter, setFilter] = useState('all');
  const [statusModal, setStatusModal] = useState({ open: false, id: null });
  const [selectedStatus, setSelectedStatus] = useState('');

  // Compute summary counts
  const summary = {
    pending: laundry.filter(l => l.status === 'pending').length,
    'in progress': laundry.filter(l => l.status === 'in progress').length,
    'ready for pickup': laundry.filter(l => l.status === 'ready for pickup').length,
    completed: laundry.filter(l => l.status === 'completed').length,
  };

  // Filtered laundry list
  const filteredLaundry = filter === 'all' ? laundry : laundry.filter(l => l.status === filter);

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>Laundry Request Queue</h2>
      {/* Summary Cards */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        <div style={{ flex: 1, background: '#f7f7fa', borderRadius: 12, padding: 18, textAlign: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{laundry.length}</div>
          <div style={{ color: '#888', fontWeight: 500 }}>Active Requests</div>
        </div>
        <div style={{ flex: 1, background: '#fffbe6', borderRadius: 12, padding: 18, textAlign: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{summary['pending']}</div>
          <div style={{ color: '#b57d29', fontWeight: 500 }}>Pending</div>
        </div>
        <div style={{ flex: 1, background: '#eaf1ff', borderRadius: 12, padding: 18, textAlign: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{summary['in progress']}</div>
          <div style={{ color: '#2a5d9f', fontWeight: 500 }}>In Washing</div>
        </div>
        <div style={{ flex: 1, background: '#d4f7e7', borderRadius: 12, padding: 18, textAlign: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{summary['ready for pickup']}</div>
          <div style={{ color: '#218c5b', fontWeight: 500 }}>Ready for Pickup</div>
        </div>
      </div>
      {/* Status Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        {statusOrder.map(s => (
          <button
            key={s}
            style={{
              background: filter === s ? '#2a5d9f' : '#f7f7fa',
              color: filter === s ? '#fff' : '#222',
              borderRadius: 8,
              padding: '8px 18px',
              fontWeight: 600,
              fontSize: 15,
              border: 'none',
              cursor: 'pointer',
            }}
            onClick={() => setFilter(s)}
          >
            {s === 'all' ? 'All' : statusLabels[s]}
          </button>
        ))}
      </div>
      {/* Laundry Request Cards */}
      <div>
        {filteredLaundry.length === 0 && (
          <div style={{ color: '#888', marginTop: 24 }}>No laundry requests</div>
        )}
        {filteredLaundry.map(l => (
          <div key={l._id} style={{ display: 'flex', alignItems: 'center', background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px #eee', marginBottom: 18, padding: 18 }}>
            {/* Icon or image placeholder */}
            <div style={{ width: 60, height: 60, background: '#f3f3f3', borderRadius: 10, marginRight: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span role="img" aria-label="laundry" style={{ fontSize: 32 }}>🧺</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontWeight: 700, fontSize: 17 }}>{l.student?.name || "—"}</span>
                <span style={{ marginLeft: 12, fontSize: 13, color: '#888' }}>Room {l.roomNumber || l.room || '—'} • {l.items} Items</span>
              </div>
              <div style={{ fontSize: 14, color: '#888', marginBottom: 6 }}>{l.type || 'Standard Wash'}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ ...statusStyles[l.status] || statusStyles.pending, borderRadius: 8, padding: '4px 12px', fontWeight: 600, fontSize: 14 }}>{statusLabels[l.status] || l.status}</span>
                <span style={{ fontSize: 12, color: '#aaa' }}>{l.timeAgo || ''}</span>
              </div>
              {/* Expanded details */}
              <div style={{ fontSize: 13, color: '#666', marginTop: 8 }}>
                <b>Order ID:</b> {l.orderId || l._id}<br />
                <b>Requested:</b> {l.date && l.time ? `${l.date} ${l.time}` : '—'}<br />
                <b>Details:</b> {l.details || '—'}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginLeft: 18 }}>
              <button style={{ background: '#eaf1ff', color: '#2a5d9f', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, border: 'none', marginBottom: 4 }}>Details</button>
              {isAdmin && (
                <button style={{ background: '#2a5d9f', color: '#fff', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, border: 'none' }}
                  onClick={() => { setStatusModal({ open: true, id: l._id }); setSelectedStatus(l.status); }}
                >Update Status</button>
              )}
            </div>
          </div>
        ))}
            {/* Top-down status modal */}
            {statusModal.open && (
              <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 9999, background: '#fff', boxShadow: '0 2px 8px #aaa', padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h3 style={{ marginBottom: 18 }}>Update Laundry Status</h3>
                <div style={{ display: 'flex', gap: 16 }}>
                  {['pending', 'in progress', 'ready for pickup', 'completed'].map(s => (
                    <button
                      key={s}
                      style={{
                        background: selectedStatus === s ? '#2a5d9f' : '#f7f7fa',
                        color: selectedStatus === s ? '#fff' : '#222',
                        borderRadius: 8,
                        padding: '8px 18px',
                        fontWeight: 600,
                        fontSize: 15,
                        border: 'none',
                        cursor: 'pointer',
                      }}
                      onClick={() => setSelectedStatus(s)}
                    >{statusLabels[s]}</button>
                  ))}
                </div>
                <div style={{ marginTop: 24 }}>
                  <button style={{ background: '#2a5d9f', color: '#fff', borderRadius: 8, padding: '8px 24px', fontWeight: 600, fontSize: 16, border: 'none', marginRight: 12 }}
                    onClick={() => { onUpdateStatus(statusModal.id, selectedStatus); setStatusModal({ open: false, id: null }); }}
                  >Update</button>
                  <button style={{ background: '#eee', color: '#222', borderRadius: 8, padding: '8px 24px', fontWeight: 600, fontSize: 16, border: 'none' }}
                    onClick={() => setStatusModal({ open: false, id: null })}
                  >Cancel</button>
                </div>
              </div>
            )}
      </div>
    </div>
  );
}
