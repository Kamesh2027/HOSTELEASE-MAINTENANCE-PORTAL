import React from "react";

export default function Modal({ open, title, message, confirmText, cancelText, onConfirm, onCancel, children }) {
  if (!open) return null;
  return (
    <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }} onClick={e => { if (e.target.className === 'modal-overlay') onCancel && onCancel(); }}>
      <div className="modal-content" style={{ background: '#fff', borderRadius: 10, padding: 30, width: 340 }}>
        {title && <h3 style={{ marginBottom: 18 }}>{title}</h3>}
        {message && <div style={{ marginBottom: 18 }}>{message}</div>}
        {children}
        {onConfirm && (
          <button
            style={{ background: '#e74c3c', color: '#fff', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, width: '100%' }}
            onClick={onConfirm}
          >{confirmText || 'OK'}</button>
        )}
        {onCancel && (
          <button
            style={{ marginTop: 8, background: '#eee', color: '#222', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, width: '100%' }}
            onClick={onCancel}
          >{cancelText || 'Cancel'}</button>
        )}
      </div>
    </div>
  );
}
