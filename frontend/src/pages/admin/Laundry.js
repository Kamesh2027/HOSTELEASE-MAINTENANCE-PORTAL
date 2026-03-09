import React, {useEffect,useState} from "react";
import API from "../../api";
import LaundryList from "../../components/LaundryList";

export default function AdminLaundry(){
  const [list, setList] = useState([]);
  const fetch = async ()=>{ const r = await API.get("/admin/laundry"); setList(r.data); };
  useEffect(()=>{ fetch() }, []);
  const update = async (id, status) => { await API.put(`/admin/laundry/${id}`, { status }); fetch(); };
  return <LaundryList laundry={list} onUpdateStatus={update} isAdmin={true} />;
}
