// src/components/StudentRooms.jsx
import React, { useEffect, useState } from "react";
import API from "../../api";

export default function StudentRooms() {
    const [viewRoomModal, setViewRoomModal] = useState(false);
  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState("");
  const [hostelFilter, setHostelFilter] = useState("");
  const [floorFilter, setFloorFilter] = useState("");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [requestModal, setRequestModal] = useState({ open: false, room: null });
  const [requestMobile, setRequestMobile] = useState("");
  const [requestName, setRequestName] = useState("");
  const [studentRoom, setStudentRoom] = useState(null);
  const [hasAnyRequest, setHasAnyRequest] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const regNo = localStorage.getItem("regNo"); // Assume regNo is stored after login

  useEffect(() => {
    fetchRooms();
  }, []);

  // Add this effect to re-fetch rooms when studentRoom changes (after removal)
  useEffect(() => {
    if (!studentRoom) fetchRooms();
  }, [studentRoom]);

  // Removed socket.io code. Use API polling or manual refresh after actions.

  const fetchRooms = async () => {
    try {
      const res = await API.get("/rooms");
      setRooms(res.data || []);
      // Find if student is already in a room
      const found = (res.data || []).find(r => r.members.some(m => m.regNo === regNo));
      setStudentRoom(found || null);
      // Check if student has any pending request
      const allRooms = res.data || [];
      const hasRequest = allRooms.some(room => (room.requests || []).some(r => r.regNo === regNo));
      setHasAnyRequest(hasRequest);
    } catch (err) {
      console.error("Error fetching rooms:", err.response?.data || err.message);
      alert("Failed to fetch rooms");
    }
  };

  const filteredRooms = rooms.filter((r) =>
    (r.number || "").toLowerCase().includes(search.toLowerCase()) &&
    (hostelFilter === "" || r.hostel === hostelFilter) &&
    (floorFilter === "" || r.floor === floorFilter)
  );

  // Room status logic (same as admin)
  const getStatus = (room) => {
    if (room.maintenance) return "maintenance";
    if (room.members?.length >= 4) return "full";
    return "available";
  };

  const closeModal = (e) => {
    if (e.target.id === "modalOverlay") setSelectedRoom(null);
  };

  const handleRegister = async (room) => {
    if (!regNo) return alert("Student regNo not found. Please login.");
    setRequestModal({ open: true, room });
    setRequestMobile("");
    setRequestName(localStorage.getItem("name") || "");
  };

  const handleRequestSubmit = async () => {
    if (!requestMobile) return; // Optionally, you can show inline error
    const name = localStorage.getItem("name") || "";
    if (!name) return;
    try {
      await API.post(`/rooms/${requestModal.room._id}/request`, { name, regNo, mobile: requestMobile });
      setRequestSent(true);
      setTimeout(() => {
        setRequestModal({ open: false, room: null });
        setRequestSent(false);
        fetchRooms();
      }, 1000);
    } catch (err) {
      // Optionally, you can show error inline or as a message in the modal
      setRequestSent(false);
    }
  };

  return (
    <div>
      <h2>Room Availability</h2>
      {studentRoom ? (
        <div style={{ marginBottom: 18, color: '#2ecc40', fontWeight: 500 }}>
          You are already assigned to Room: {studentRoom.hostel} - {studentRoom.number} (Floor {studentRoom.floor})
        </div>
      ) : (
        <div style={{ marginBottom: 18, color: '#e74c3c', fontWeight: 500 }}>
          You are not assigned to any room.
        </div>
      )}
      <div style={{ display: 'flex', gap: 12, marginBottom: 15, alignItems: 'center' }}>
        <select value={hostelFilter} onChange={e => setHostelFilter(e.target.value)} style={{ padding: 8, borderRadius: 6, fontSize: 15, width: 140 }}>
          <option value="">All Hostels</option>
          {[...new Set(rooms.map(r => r.hostel))].map(h => <option key={h} value={h}>{h}</option>)}
        </select>
        <select value={floorFilter} onChange={e => setFloorFilter(e.target.value)} style={{ padding: 8, borderRadius: 6, fontSize: 15, width: 120 }}>
          <option value="">All Floors</option>
          {[...new Set(rooms.map(r => r.floor))].map(f => <option key={f} value={f}>{f}</option>)}
        </select>
        <input
          type="text"
          placeholder="Search Room Number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: 8, borderRadius: 6, fontSize: 15, width: 180 }}
        />
        {studentRoom && (
          <button style={{ cursor: 'pointer', marginLeft: 'auto', background: '#2a5d9f', color: '#fff', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15 }} onClick={() => setViewRoomModal(true)}>
            View My Room
          </button>
        )}
      </div>
            {/* Modal to show all member details for student's room */}
            {studentRoom && viewRoomModal && (
              <div className="modal-overlay" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={e => { if (e.target.className === "modal-overlay") setViewRoomModal(false); }}>
                  <div className="modal-content" style={{ overflowY: 'auto',maxHeight: 600, maxWidth: 400, margin: 'auto', textAlign: 'center', padding: 32, borderRadius: 12 }}>
                  <h3 style={{ marginBottom: 18, fontWeight: 700 }}>Room Details: {studentRoom.hostel} - {studentRoom.number}</h3>
                  <div style={{ marginBottom: 12, fontSize: 17 }}><b>Floor:</b> {studentRoom.floor}</div>
                  <div style={{ marginBottom: 18, fontSize: 16 }}>
                    <div style={{ marginBottom: 6 }}><b>Occupied:</b> {studentRoom.members?.length || 0} / 4</div>
                    <div style={{ marginBottom: 6 }}><b>Available:</b> {4 - (studentRoom.members?.length || 0)}</div>
                    <div style={{ marginBottom: 12 }}><b>Requests:</b> {studentRoom.requests?.length || 0}</div>
                  </div>
                  <div style={{ marginBottom: 12, fontSize: 16 }}><b>Members:</b></div>
                  {studentRoom.members && studentRoom.members.length > 0 ? (
                    studentRoom.members.map((m, i) => (
                      <div key={i} style={{ background: '#f8f9fa', padding: 10, borderRadius: 8, marginBottom: 10, textAlign: 'left', boxShadow: '0 1px 4px #eee' }}>
                        <div><b>Name:</b> {m.name}</div>
                        <div><b>RegNo:</b> {m.regNo}</div>
                        <div><b>Email:</b> {m.email}</div>
                        <div><b>Mobile:</b> {m.mobile}</div>
                      </div>
                    ))
                  ) : (
                    <div style={{ color: '#888', marginBottom: 12 }}>No members assigned yet.</div>
                  )}
                  <button style={{ marginTop: 12, background: '#3498db', color: '#fff', borderRadius: 8, padding: '10px 24px', fontWeight: 600, fontSize: 16, width: '100%' }} onClick={() => setViewRoomModal(false)}>Close</button>
                </div>
              </div>
            )}
      {/* Removed duplicate not assigned message */}
      <div className="room-grid">
        {filteredRooms.map((room) => {
          const hasRequested = (room.requests || []).some(r => r.regNo === regNo);
          const maxRequests = (room.requests || []).length >= 4;
          return (
            <div key={room._id} className="room-card">
              <div className={`room-status ${getStatus(room)}`} style={{ display: 'inline-block', width: 'fit-content', minWidth: 0, padding: '4px 12px', marginBottom: 16, marginRight: 0, position: 'relative' }}>{getStatus(room).toUpperCase()}</div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                <h4 style={{ margin: 0 }}>{room.hostel} - Room {room.number}</h4>
              </div>
              <div className="room-floor">Floor {room.floor}</div>
              <div style={{ color: '#888', fontSize: 15, marginBottom: 8 }}>{room.wing || ''}</div>
              <div className="room-occupancy">Occupancy {room.members?.length || 0}/4 Members</div>
              <div className="room-bar">
                <div className="room-bar-inner" style={{ width: `${((room.members?.length || 0) / 4) * 100}%` }}></div>
              </div>
              <div className="room-action">
                <button onClick={() => setSelectedRoom(room)}>View</button>
                {!studentRoom && room.members.length < 4 && !hasAnyRequest && !hasRequested && !maxRequests && (
                  <button style={{ marginTop: 8, background: '#2ecc40', color: '#fff', borderRadius: 6, padding: '6px 12px', fontWeight: 500 }} onClick={() => handleRegister(room)}>
                    Request
                  </button>
                )}
                {!studentRoom && room.members.length < 4 && hasRequested && (
                  <button style={{ marginTop: 8, background: '#aaa', color: '#fff', borderRadius: 6, padding: '6px 12px', fontWeight: 500 }} disabled>
                    Request Sent
                  </button>
                )}
                {!studentRoom && room.members.length < 4 && !hasRequested && (hasAnyRequest || maxRequests) && (
                  <button style={{ marginTop: 8, background: '#aaa', color: '#fff', borderRadius: 6, padding: '6px 12px', fontWeight: 500 }} disabled>
                    {maxRequests ? 'Max Requests' : 'Request Disabled'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {requestModal.open && (
        <div className="modal-overlay" onClick={e => { if (e.target.className === "modal-overlay") setRequestModal({ open: false, room: null }); }}>
          <div className="modal-content" style={{ maxWidth: 400 }}>
            <h3>Request to Join Room</h3>
            <div style={{ marginBottom: 12 }}>
              <b>Room:</b> {requestModal.room.hostel} - {requestModal.room.number}<br />
              <b>Floor:</b> {requestModal.room.floor}
              <div style={{ marginTop: 8, color: '#888', fontSize: 15 }}>
                <b>Name:</b> {localStorage.getItem("name") || "Not found"}
              </div>
            </div>
            <input
              type="text"
              placeholder="Enter your mobile number"
              value={requestMobile}
              onChange={e => setRequestMobile(e.target.value)}
              style={{ marginBottom: 12, width: '100%', padding: 8, borderRadius: 6 }}
              disabled={requestSent}
            />
            <button style={{ width: '100%', background: requestSent ? '#aaa' : undefined }} onClick={handleRequestSubmit} disabled={requestSent}>
              {requestSent ? 'Request Sent' : 'Send Request'}
            </button>
            <button style={{ marginTop: 8, background: '#eee', color: '#222', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: 15, width: '100%' }} onClick={() => setRequestModal({ open: false, room: null })} disabled={requestSent}>Cancel</button>
          </div>
        </div>
      )}

      {selectedRoom && (
        <div id="modalOverlay" onClick={closeModal} className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
            <h3>Room Details: {selectedRoom.hostel} - {selectedRoom.number}</h3>
            <p>Floor: {selectedRoom.floor}</p>
            <hr />
            <div style={{ fontWeight: 500, fontSize: 16, marginBottom: 5 }}>
              Occupied: {selectedRoom.members?.length || 0} / 4<br />
              Available: {4 - (selectedRoom.members?.length || 0)}<br />
              Requests: {selectedRoom.requests?.length || 0}
            </div>
            <div style={{ marginTop: 10 }}>
              <button onClick={() => setSelectedRoom(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
