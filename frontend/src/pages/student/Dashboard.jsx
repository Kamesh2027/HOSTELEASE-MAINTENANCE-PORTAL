import React, { useEffect, useState } from "react";
import API from "../../api";
import MenuList from "../../components/MenuList";
import QueryList from "../../components/QueryList";
import LaundryList from "../../components/LaundryList";

export default function StudentDashboard() {
  const [menu, setMenu] = useState([]);
  const [queries, setQueries] = useState([]);
  const [laundry, setLaundry] = useState([]);

  const fetchAll = async () => {
    const [m, q, l] = await Promise.all([
      API.get("/menu"),
      API.get("/student/queries"),
      API.get("/student/laundry")
    ]).catch(()=>[ {data:[]},{data:[]},{data:[]} ]);
    setMenu(m.data || []);
    setQueries(q.data || []);
    setLaundry(l.data || []);
  };

  useEffect(()=>{ fetchAll(); }, []);

  return (
    <div>
      <h2>Welcome</h2>
      <MenuList menu={menu} />
      <div className="grid">
        <div style={{flex:1}}>
          <div className="card">
            <h3>Submit Query</h3>
            <p>Use the “My Queries” page to track status.</p>
            <a className="btn" href="/student/queries">Go to Queries</a>
          </div>
        </div>
        <div style={{flex:1}}>
          <div className="card">
            <h3>Laundry</h3>
            <p>Place laundry requests from Laundry page.</p>
            <a className="btn" href="/student/laundry">Go to Laundry</a>
          </div>
        </div>
      </div>

      <QueryList queries={queries} isAdmin={false} />
      <LaundryList laundry={laundry} isAdmin={false} />
    </div>
  );
}
