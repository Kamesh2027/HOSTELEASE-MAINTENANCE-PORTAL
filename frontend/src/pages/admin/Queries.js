
import React, { useState, useEffect } from "react";
import Modal from "../../components/Modal";
import QueryList from '../../components/QueryList';
import API from '../../api';

export default function AdminQueries(){
  const [queries, setQueries] = useState([]);
  const [respondModal, setRespondModal] = useState({ open: false, query: null });
  const [viewModal, setViewModal] = useState({ open: false, query: null });
  const [responseText, setResponseText] = useState("");
  const [modal, setModal] = useState({ open: false, message: '' });
  const [confirmModal, setConfirmModal] = useState({ open: false, message: '', onConfirm: null });
  const fetch = async ()=>{ const r = await API.get("/admin/queries"); setQueries(r.data); };
  useEffect(()=>{ fetch() }, []);

  const updateStatus = async (id, status) => { await API.put(`/admin/queries/${id}`, { status }); fetch(); };
  const handleRespond = (query) => {
    setRespondModal({ open: true, query });
    setResponseText(query.response || "");
  };
  const handleView = (query) => {
    setViewModal({ open: true, query });
  };
  const handleDelete = (id) => {
    setConfirmModal({ open: true, message: "Delete this query?", onConfirm: () => handleDeleteQuery(id) });
  };
  const handleDeleteQuery = async (id) => {
    await API.delete(`/admin/queries/${id}`);
    setModal({ open: true, message: "Query deleted successfully." });
    fetch();
  };
  const handleSendResponse = async () => {
    await API.post(`/admin/queries/${respondModal.query._id}/respond`, { response: responseText });
    setRespondModal({ open: false, query: null });
    setResponseText("");
    fetch();
  };
  return (
    <>
      <QueryList
        queries={queries}
        onUpdateStatus={updateStatus}
        isAdmin={true}
        onRespond={handleRespond}
        onView={handleView}
        onDelete={handleDelete}
      />
      {respondModal.open && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div className="modal-content" style={{ background: '#fff', borderRadius: 10, padding: 30, width: 400 }}>
            <h3 style={{ marginBottom: 18 }}>Respond to Query</h3>
            <div style={{ marginBottom: 12 }}><b>Subject:</b> {respondModal.query.subject}</div>
            <div style={{ marginBottom: 12 }}><b>Description:</b> {respondModal.query.description}</div>
            <textarea
              value={responseText}
              onChange={e => setResponseText(e.target.value)}
              placeholder="Type your response..."
              style={{ width: '100%', minHeight: 80, borderRadius: 6, padding: 8, fontSize: 15, marginBottom: 16 }}
            />
            <button style={{ background: '#2ecc40', color: '#fff', borderRadius: 8, padding: '10px 22px', fontWeight: 600, fontSize: 16, marginRight: 10 }} onClick={handleSendResponse}>Send Response</button>
            <button style={{ background: '#eee', color: '#222', borderRadius: 8, padding: '10px 22px', fontWeight: 600, fontSize: 16 }} onClick={() => setRespondModal({ open: false, query: null })}>Cancel</button>
          </div>
        </div>
      )}
      {viewModal.open && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div className="modal-content" style={{ background: '#fff', borderRadius: 10, padding: 30, width: 400 }}>
            <h3 style={{ marginBottom: 18 }}>Query Details</h3>
            <div style={{ marginBottom: 12 }}><b>Student Name:</b> {viewModal.query.student?.name || "—"}</div>
            <div style={{ marginBottom: 12 }}><b>Reg No:</b> {viewModal.query.student?.regNo || "—"}</div>
            <div style={{ marginBottom: 12 }}><b>Description:</b> {viewModal.query.description}</div>
            <button style={{ background: '#eee', color: '#222', borderRadius: 8, padding: '10px 22px', fontWeight: 600, fontSize: 16 }} onClick={() => setViewModal({ open: false, query: null })}>Close</button>
          </div>
        </div>
      )}
      {/* Modal components for notifications and confirmations */}
      <>
        <Modal
          open={modal.open}
          title="Notification"
          message={modal.message}
          confirmText="OK"
          onConfirm={() => setModal({ open: false, message: '' })}
        />
        <Modal
          open={confirmModal.open}
          title="Confirm"
          message={confirmModal.message}
          confirmText="Yes"
          cancelText="No"
          onConfirm={() => { confirmModal.onConfirm && confirmModal.onConfirm(); setConfirmModal({ open: false, message: '', onConfirm: null }); }}
          onCancel={() => setConfirmModal({ open: false, message: '', onConfirm: null })}
        />
      </>
    </>
  );
}
