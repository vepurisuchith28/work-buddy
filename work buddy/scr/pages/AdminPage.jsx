import { useEffect, useState } from "react";
import { supabase } from "../supabase";


export default function AdminPage() {
const [records, setRecords] = useState([]);


useEffect(() => {
fetchAll();
}, []);


async function fetchAll() {
const { data } = await supabase.from("password strength checker").select("*");
setRecords(data || []);
}


async function deleteRecord(id) {
await supabase.from("password strength checker").delete().eq("id", id);
fetchAll();
}


return (
<div className="p-10">
<h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
{records.map(r => (
<div key={r.id} className="flex justify-between items-center border p-3 mb-2">
<span>{r.name} — {r.goal}</span>
<button className="bg-red-500 text-white px-3 py-1" onClick={() => deleteRecord(r.id)}>Delete</button>
</div>
))}
</div>
);
}