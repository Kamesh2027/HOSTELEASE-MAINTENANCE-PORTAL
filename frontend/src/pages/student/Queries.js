

import React, { useState, useEffect } from "react";
import QueryList from "../../components/QueryList";
import API from "../../api";

export default function StudentQueries(){
  const [queries, setQueries] = useState([]);
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("Maintenance Issue");
  const [desc, setDesc] = useState("");

  const fetch = async ()=>{ const res = await API.get("/student/queries"); setQueries(res.data); };

  useEffect(()=>{ fetch() }, []);

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/student/queries", { subject, description: desc, category });
    setSubject(""); setDesc("");
    fetch();
  };

  const handleView = (query) => {
    // Implement view logic (e.g., open modal, show details)
    alert(`View query: ${query.subject}`);
  };

  return (
    <div>
      <h2>Submit a Query</h2>
      <div className="card">
        <form onSubmit={submit}>
          <div className="row"><input placeholder="Subject" value={subject} onChange={e=>setSubject(e.target.value)} required/></div>
          <div className="row">
            <select value={category} onChange={e=>setCategory(e.target.value)}>
              <option>Maintenance Issue</option>
              <option>Food Related</option>
              <option>Facilities</option>
              <option>Other</option>
            </select>
          </div>
          <div className="row"><textarea placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} rows="4" /></div>
          <button className="btn" type="submit">Submit Query</button>
        </form>
      </div>

      <QueryList
        queries={queries}
        isAdmin={false}
        onView={handleView}
      />
    </div>
  );
}
