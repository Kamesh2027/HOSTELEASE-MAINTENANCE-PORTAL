import { useEffect, useState } from "react";
import API from "../../api";
import Modal from "../../components/Modal";

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [deleteModal, setDeleteModal] = useState({ open: false, student: null });
  const [errorModal, setErrorModal] = useState({ open: false, message: '' });

  useEffect(() => {
    API.get("/admin/users")
      .then((res) => setStudents(res.data.filter(u => u.role === "student")))
      .catch(() => setStudents([]));
  }, []);

  return (
    <div>
      <h2>Student List</h2>
      <div className="card">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: 8 }}>Name</th>
              <th style={{ textAlign: 'left', padding: 8 }}>Action</th>
              <th style={{ textAlign: 'left', padding: 8 }}>Reg No</th>
              <th style={{ textAlign: 'left', padding: 8 }}>Email</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id}>
                <td style={{ padding: 8 }}>{s.name}</td>
                <td style={{ padding: 8 }}>{s.regNo}</td>
                <td style={{ padding: 8 }}>{s.email}</td>
                <td style={{ padding: 8 }}>
                  <button
                    style={{ background: '#e74c3c', color: '#fff', borderRadius: 6, padding: '6px 12px', fontWeight: 500, border: 'none', cursor: 'pointer' }}
                    onClick={() => setDeleteModal({ open: true, student: s })}
                  >Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal
        open={deleteModal.open}
        title="Confirm Student Deletion"
        message={deleteModal.student ? `Are you sure you want to permanently delete ${deleteModal.student.name} (${deleteModal.student.regNo})?` : ''}
        confirmText="Confirm Delete"
        cancelText="Cancel"
        onConfirm={async () => {
          try {
            await API.delete(`/admin/users/${deleteModal.student._id}`);
            setStudents(students.filter(u => u._id !== deleteModal.student._id));
            setDeleteModal({ open: false, student: null });
          } catch (err) {
            setDeleteModal({ open: false, student: null });
            setErrorModal({ open: true, message: err.response?.data?.msg || 'Failed to delete student' });
          }
        }}
        onCancel={() => setDeleteModal({ open: false, student: null })}
      />
      <Modal
        open={errorModal.open}
        title="Error"
        message={errorModal.message}
        confirmText="OK"
        onConfirm={() => setErrorModal({ open: false, message: '' })}
      />
    </div>
  );
}
