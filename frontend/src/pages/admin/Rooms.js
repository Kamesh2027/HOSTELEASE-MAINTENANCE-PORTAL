import React, { useEffect, useState } from "react";
import Modal from "../../components/Modal";
import API from "../../api";

const hostelNames = ["Pearl", "Ruby", "Emerald"];
const floorOptions = ["1", "2", "3"];

export default function AdminRooms() {
          const [modal, setModal] = useState({ open: false, message: '' });
        // Reject join request handler
        const handleRejectRequest = async (room, req, idx) => {
          try {
            // Remove request from room (update backend)
            await API.post(`/rooms/${room._id}/reject-request`, { regNo: req.regNo });
            const updatedRequests = requestsModal.requests.filter((_, i) => i !== idx);
            setRequestsModal({ ...requestsModal, requests: updatedRequests });
            fetchRooms();
            setModal({ open: true, message: "Request rejected." });
          } catch (err) {
            setModal({ open: true, message: err.response?.data?.msg || "Failed to reject request" });
          }
        };
      // Accept join request handler
      const handleAcceptRequest = async (room, req, idx) => {
        try {
          // Try to fetch student email from backend
          let email = "";
          try {
            const userRes = await API.get(`/admin/users`);
            const user = userRes.data.find(u => u.regNo === req.regNo);
            email = user?.email || "";
          } catch {}
          await API.post(`/rooms/${room._id}/add-student`, {
            name: req.name,
            regNo: req.regNo,
            mobile: req.mobile,
            email
          });
          // Remove request from room (update backend)
          const updatedRequests = requestsModal.requests.filter((_, i) => i !== idx);
          setRequestsModal({ ...requestsModal, requests: updatedRequests });
          // Optionally update backend to remove request (not implemented here)
          fetchRooms();
          setModal({ open: true, message: "Student added to room!" });
        } catch (err) {
          setModal({ open: true, message: err.response?.data?.msg || "Failed to accept request" });
        }
      };
    const [requestsModal, setRequestsModal] = useState({ open: false, room: null, requests: [] });

    const handleViewRequests = async (room) => {
      try {
        const res = await API.get(`/rooms/${room._id}/requests`);
        setRequestsModal({ open: true, room, requests: res.data });
      } catch (err) {
        setModal({ open: true, message: err.response?.data?.msg || "Failed to fetch requests" });
      }
    };
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({ hostel: "", floor: "", number: "" });
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [search, setSearch] = useState("");
  const [activeFloor, setActiveFloor] = useState("all");
  const [student, setStudent] = useState({ name: "", regNo: "", mobile: "", email: "" });
  const [removeModal, setRemoveModal] = useState({ open: false, member: null, roomId: null });
  const [deleteRoomModal, setDeleteRoomModal] = useState({ open: false, roomId: null });

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await API.get("/rooms");
      setRooms(res.data);
    } catch (err) {
      console.error("Error fetching rooms:", err);
    }
  };

  const addRoom = async () => {
    try {
      if (!form.hostel || !form.floor || !form.number) return setModal({ open: true, message: "Fill all fields" });
      const exists = rooms.some(r => r.hostel === form.hostel && r.floor === form.floor && r.number === form.number);
      if (exists) return setModal({ open: true, message: "Room already exists in this hostel and floor" });
      const floorCount = rooms.filter(r => r.hostel === form.hostel).map(r => r.floor).filter((v, i, arr) => arr.indexOf(v) === i).length;
      if (floorCount >= 3 && !rooms.some(r => r.hostel === form.hostel && r.floor === form.floor)) return setModal({ open: true, message: "Each hostel can only have 3 floors" });
      await API.post("/rooms", form);
      setForm({ hostel: "", floor: "", number: "" });
      setShowAddRoom(false);
      fetchRooms();
    } catch (err) {
      setModal({ open: true, message: err.response?.data?.msg || "Failed to add room" });
    }
  };

  // Filter and search logic
  const filteredRooms = rooms.filter(r => {
    const matchesFloor = activeFloor === "all" || r.floor === activeFloor;
    const matchesSearch =
      r.hostel.toLowerCase().includes(search.toLowerCase()) ||
      r.number.toLowerCase().includes(search.toLowerCase());
    return matchesFloor && matchesSearch;
  });

  // Room status logic
  const getStatus = (room) => {
    if (room.maintenance) return "maintenance";
    if (room.members?.length >= 4) return "full";
    return "available";
  };

  return (
    <div>
      <h2>Manage Rooms</h2>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
        <div className="room-filters">
          <button className={`room-filter-btn${activeFloor === "all" ? " active" : ""}`} onClick={() => setActiveFloor("all")}>All Floors</button>
          {floorOptions.map(f => (
            <button key={f} className={`room-filter-btn${activeFloor === f ? " active" : ""}`} onClick={() => setActiveFloor(f)}>
              Floor {f}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Search room, floor or wing..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ marginLeft: 24, padding: 8, borderRadius: 8, fontSize: 16, width: 240 }}
        />
        <button
          style={{ marginLeft: "auto", background: "#2a5d9f", cursor:"pointer", color: "#fff", border: "none", borderRadius: 8, padding: "10px 22px", fontWeight: 600, fontSize: 16 }}
          onClick={() => { setShowAddRoom(true); setForm({ hostel: "", floor: "", number: "" }); }}
        >+ Add New Room</button>
      </div>
      {/* Add Room Modal */}
      {showAddRoom && (
        <div className="modal-overlay" onClick={e => { if (e.target.className === "modal-overlay") setShowAddRoom(false); }}>
          <div className="modal-content" style={{ maxWidth: 400 }}>
            <h3 style={{ marginBottom: 18, color: '#2a5d9f' }}>Add New Room</h3>
            <select
              value={form.hostel}
              onChange={e => setForm({ ...form, hostel: e.target.value })}
              style={{ marginBottom: "10px", width: "100%", padding: "8px", borderRadius: "6px" }}
            >
              <option value="">Select Hostel</option>
              {hostelNames.map(h => <option key={h} value={h}>{h}</option>)}
            </select>
            <select
              value={form.floor}
              onChange={e => setForm({ ...form, floor: e.target.value })}
              style={{ marginBottom: "10px", width: "100%", padding: "8px", borderRadius: "6px" }}
            >
              <option value="">Select Floor</option>
              {floorOptions.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
            <input
              placeholder="Room Number"
              value={form.number}
              onChange={e => setForm({ ...form, number: e.target.value })}
              style={{ marginBottom: "10px", width: "304px", padding: "8px", borderRadius: "6px" }}
            />
            <button onClick={addRoom} style={{ width: '100%' }}>Add Room</button>
            <button style={{ marginTop: 8, background: '#eee', color: '#222', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, width: '100%' }} onClick={() => setShowAddRoom(false)}>Cancel</button>
          </div>
        </div>
      )}
      {/* Room Edit Modal */}
      {selectedRoom && (
        <div className="modal-overlay" onClick={e => { if (e.target.className === "modal-overlay") setSelectedRoom(null); }}>
          <div className="modal-content" style={{ maxWidth: 420, maxHeight: 520, overflowY: 'auto' }}>
            <h3 style={{ marginBottom: 18, color: '#2a5d9f' }}>Edit Room</h3>
            <div style={{ marginBottom: 10 }}><b>Hostel:</b> {selectedRoom.hostel}</div>
            <div style={{ marginBottom: 10 }}><b>Floor:</b> {selectedRoom.floor}</div>
            <div style={{ marginBottom: 10 }}><b>Room:</b> {selectedRoom.number}</div>
            <div style={{ marginBottom: 10 }}><b>Occupancy:</b> {selectedRoom.members?.length || 0}/4</div>
            <button style={{ marginBottom: 14, background: '#2a5d9f', color: '#fff', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, width: '100%' }} onClick={() => handleViewRequests(selectedRoom)}>
              View Requests
            </button>
            {/* Add Student Form */}
            <form onSubmit={e => {
              e.preventDefault();
              if (!student.name || !student.regNo || !student.mobile || !student.email) return setModal({ open: true, message: "Fill all fields" });
              if (selectedRoom.members?.length >= 4) return setModal({ open: true, message: "Room is full" });
              if (selectedRoom.members.some(m => m.regNo === student.regNo)) return setModal({ open: true, message: `A student with registration number "${student.regNo}" is already assigned to this room.` });
              if (selectedRoom.members.some(m => m.email === student.email)) return setModal({ open: true, message: `A student with email "${student.email}" is already assigned to this room.` });
              API.post(`/rooms/${selectedRoom._id}/add-student`, student)
                .then(() => { setStudent({ name: '', regNo: '', mobile: '', email: '' }); fetchRooms(); })
                .catch(err => setModal({ open: true, message: err.response?.data?.msg || "Failed to add student" }));
            }}>
              <input
                placeholder="Student Name"
                value={student?.name || ''}
                onChange={e => setStudent({ ...student, name: e.target.value })}
                style={{ marginBottom: "8px", width: "100%", padding: "8px", borderRadius: "6px" }}
              />
              <input
                placeholder="Reg No"
                value={student?.regNo || ''}
                onChange={e => setStudent({ ...student, regNo: e.target.value })}
                style={{ marginBottom: "8px", width: "100%", padding: "8px", borderRadius: "6px" }}
              />
              <input
                placeholder="Mobile"
                value={student?.mobile || ''}
                onChange={e => setStudent({ ...student, mobile: e.target.value })}
                style={{ marginBottom: "8px", width: "100%", padding: "8px", borderRadius: "6px" }}
              />
              <input
                placeholder="Email"
                type="email"
                value={student?.email || ''}
                onChange={e => setStudent({ ...student, email: e.target.value })}
                style={{ marginBottom: "8px", width: "100%", padding: "8px", borderRadius: "6px" }}
                required
              />
              <button type="submit" style={{ width: '100%' }}>Add Student</button>
            </form>
            {/* List Students */}
            <div style={{ marginTop: 18 }}>
              <b>Current Members:</b>
              {selectedRoom.members?.length === 0 ? (
                <div style={{ color: '#888', marginTop: 6 }}>No students assigned.</div>
              ) : (
                selectedRoom.members.map((m, i) => (
                  <div key={i} style={{ background: '#f8f9fa', padding: 8, borderRadius: 6, marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>{m.name} ({m.regNo})<br /><span style={{ color: '#888', fontSize: 13 }}>Mobile: {m.mobile}</span></span>
                    <button style={{ background: '#e74c3c', color: '#fff', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: 13 }} onClick={() => setRemoveModal({ open: true, member: m, roomId: selectedRoom._id })}>Remove</button>
                  </div>
                ))
              )}
              <button style={{ marginTop: 12, background: '#e74c3c', color: '#fff', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, width: '100%' }}
                onClick={() => setDeleteRoomModal({ open: true, roomId: selectedRoom._id })}>
                Delete Room
              </button>
            </div>
            <button style={{ marginTop: 16, background: '#eee', color: '#222', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, width: '100%' }} onClick={() => setSelectedRoom(null)}>Close</button>
          </div>
        </div>
      )}
      {/* Room Remove Confirmation Modal */}
      {removeModal && removeModal.open && (
        <div className="modal-overlay" onClick={e => { if (e.target.className === "modal-overlay") setRemoveModal({ open: false }); }}>
          <div className="modal-content" style={{ maxWidth: 340 }}>
            <h3>Confirm Removal</h3>
            <div style={{ marginBottom: 18 }}>
              Are you sure you want to remove <b>{removeModal.member.name} ({removeModal.member.regNo})</b> from this room?
            </div>
            <button style={{ background: '#e74c3c', color: '#fff', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, width: '100%' }}
              onClick={() => {
                API.delete(`/rooms/${removeModal.roomId}/student/${removeModal.member._id}`)
                  .then(() => { fetchRooms(); setRemoveModal({ open: false }); })
                  .catch(err => { setModal({ open: true, message: err.response?.data?.msg || "Failed to remove student" }); setRemoveModal({ open: false }); });
              }}>
              Confirm Remove
            </button>
            <button style={{ marginTop: 8, background: '#eee', color: '#222', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, width: '100%' }}
              onClick={() => setRemoveModal({ open: false })}>
              Cancel
            </button>
          </div>
        </div>
      )}
      {/* Room Delete Confirmation Modal */}
      {deleteRoomModal && deleteRoomModal.open && (
        <div className="modal-overlay" onClick={e => { if (e.target.className === "modal-overlay") setDeleteRoomModal({ open: false }); }}>
          <div className="modal-content" style={{ maxWidth: 340 }}>
            <h3>Confirm Room Deletion</h3>
            <div style={{ marginBottom: 18 }}>
              Are you sure you want to delete this room? All assigned students will also be deleted.
            </div>
            <button style={{ background: '#e74c3c', color: '#fff', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, width: '100%' }}
              onClick={() => {
                API.delete(`/rooms/${deleteRoomModal.roomId}`)
                  .then(() => { fetchRooms(); setDeleteRoomModal({ open: false }); setSelectedRoom(null); })
                  .catch(err => { setModal({ open: true, message: err.response?.data?.msg || "Failed to delete room" }); setDeleteRoomModal({ open: false }); });
                const [modal, setModal] = useState({ open: false, message: '' });
                // ...existing code...
                <Modal
                  open={modal.open}
                  title="Notification"
                  message={modal.message}
                  confirmText="OK"
                  onConfirm={() => setModal({ open: false, message: '' })}
                />
              }}>
              Confirm Delete
            </button>
            <button style={{ marginTop: 8, background: '#eee', color: '#222', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, width: '100%' }}
              onClick={() => setDeleteRoomModal({ open: false })}>
              Cancel
            </button>
          </div>
        </div>
      )}
      {/* Room Cards Grid */}
      <div className="room-grid">
        {filteredRooms.map((r) => (
          <div key={r._id} className="room-card">
                  {requestsModal.open && (
                    <div className="modal-overlay" onClick={e => { if (e.target.className === "modal-overlay") setRequestsModal({ open: false, room: null, requests: [] }); }}>
                      <div className="modal-content" style={{ maxWidth: 420, maxHeight: 520, overflowY: 'auto' }}>
                        <h3>Room Join Requests</h3>
                        <div style={{ marginBottom: 10 }}><b>Room:</b> {requestsModal.room.hostel} - {requestsModal.room.number}</div>
                        <div style={{ marginBottom: 10 }}><b>Floor:</b> {requestsModal.room.floor}</div>
                        {requestsModal.requests.length === 0 ? (
                          <div style={{ color: '#888', marginTop: 6 }}>No join requests.</div>
                        ) : (
                          requestsModal.requests
                            .filter(req => !req.status || req.status === 'pending')
                            .map((req, i) => (
                              <div key={i} style={{ background: '#f8f9fa', padding: 8, borderRadius: 6, marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span>
                                  <b>Name:</b> {req.name}<br />
                                  <b>RegNo:</b> {req.regNo}<br />
                                  <b>Mobile:</b> {req.mobile}<br />
                                  <span style={{ color: '#888', fontSize: 13 }}>Requested: {new Date(req.requestedAt).toLocaleString()}</span>
                                </span>
                                <div style={{ display: 'flex', gap: 8 }}>
                                  <button style={{ background: '#2ecc40', color: '#fff', borderRadius: 6, padding: '6px 12px', fontWeight: 500 }} onClick={async () => {
                                    await handleAcceptRequest(requestsModal.room, req, i);
                                    // Remove request from UI after accept
                                    const updatedRequests = requestsModal.requests.filter((_, idx) => idx !== i);
                                    setRequestsModal({ ...requestsModal, requests: updatedRequests });
                                  }}>Accept</button>
                                  <button style={{ background: '#e74c3c', color: '#fff', borderRadius: 6, padding: '6px 12px', fontWeight: 500 }} onClick={async () => {
                                    await handleRejectRequest(requestsModal.room, req, i);
                                    // Remove request from UI after reject
                                    const updatedRequests = requestsModal.requests.filter((_, idx) => idx !== i);
                                    setRequestsModal({ ...requestsModal, requests: updatedRequests });
                                  }}>Reject</button>
                                </div>
                              </div>
                            ))
                        )}
                        <button style={{ marginTop: 16, background: '#eee', color: '#222', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, width: '100%' }} onClick={() => setRequestsModal({ open: false, room: null, requests: [] })}>Close</button>
                      </div>
                    </div>
                  )}
            <div className={`room-status ${getStatus(r)}`} style={{ display: 'inline-block', width: 'fit-content', minWidth: 0, padding: '4px 12px', marginBottom: 16, marginRight: 0, position: 'relative' }}>{getStatus(r).toUpperCase()}</div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
              <h4 style={{ margin: 0 }}>{r.hostel} - Room {r.number}</h4>
            </div>
            <div className="room-floor">Floor {r.floor}</div>
            <div style={{ color: '#888', fontSize: 15, marginBottom: 8 }}>{r.wing || ''}</div>
            <div className="room-occupancy">Occupancy {r.members?.length || 0}/4 Members</div>
            <div className="room-bar">
              <div className="room-bar-inner" style={{ width: `${((r.members?.length || 0) / 4) * 100}%` }}></div>
            </div>
            <div className="room-action" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button onClick={() => setSelectedRoom(r)}>Edit Room</button>
              {r.requests && r.requests.length > 0 && (
                <>
                  <span style={{ background: '#4aa3ff', color: '#fff', borderRadius: 8, padding: '4px 12px', fontWeight: 600, fontSize: 14 }}>
                    Requests: {r.requests.length}
                  </span>
                  {/* <button style={{ background: '#2a5d9f', color: '#fff', borderRadius: 8, padding: '4px 12px', fontWeight: 600, fontSize: 14 }} onClick={() => handleViewRequests(r)}>
                    View Requests
                  </button> */}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
