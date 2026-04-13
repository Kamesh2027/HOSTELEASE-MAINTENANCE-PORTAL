import React, {useState,useEffect} from "react";
import API from "../../api";
import LaundryList from "../../components/LaundryList";

export default function StudentLaundry(){
  const [items, setItems] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [list, setList] = useState([]);

  const fetch = async ()=>{ const r = await API.get("/student/laundry"); setList(r.data); };
  useEffect(()=>{ fetch() }, []);

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/student/laundry", { items: Number(items), date, time });
    setItems(0); setDate(""); setTime(""); fetch();
  };

  return (
    <div>
      <h2>Laundry</h2>
      <div className="card">
        <form onSubmit={submit}>
          <div className="row">
            <input type="number" min="1" placeholder="Number of items" value={items} onChange={e=>setItems(e.target.value)} required/>
          </div>
          <div className="row">
            <input type="date" value={date} onChange={e=>setDate(e.target.value)} required />
            <input type="time" value={time} onChange={e=>setTime(e.target.value)} required style={{ marginLeft: 8 }} />
          </div>
          <button className="btn" type="submit">Submit Request</button>
        </form>
      </div>

      <LaundryList laundry={list} isAdmin={false} />
    </div>
  );
}
