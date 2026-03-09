import React, {useEffect, useState} from "react";
import API from "../../api";

export default function AdminDashboard(){
  const [stats, setStats] = useState({users:0,rooms:0,queries:0,laundry:0});
  useEffect(()=>{ API.get("/admin/dashboard").then(r=>setStats(r.data)).catch(()=>{}) }, []);
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="grid">
        <div className="card" style={{flex:1}}>
          <h4>Students</h4><div style={{fontSize:28,fontWeight:700}}>{stats.users}</div>
        </div>
        <div className="card" style={{flex:1}}>
          <h4>Rooms</h4><div style={{fontSize:28,fontWeight:700}}>{stats.rooms}</div>
        </div>
        <div className="card" style={{flex:1}}>
          <h4>Queries</h4><div style={{fontSize:28,fontWeight:700}}>{stats.queries}</div>
        </div>
        <div className="card" style={{flex:1}}>
          <h4>Laundry</h4><div style={{fontSize:28,fontWeight:700}}>{stats.laundry}</div>
        </div>
      </div>
    </div>
  );
}
