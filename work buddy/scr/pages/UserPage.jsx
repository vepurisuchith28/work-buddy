import { useEffect, useState } from "react";
import { supabase } from "../supabase";


export default function UserPage(){
const [name, setName] = useState("");
const [goal, setGoal] = useState("");
const [buddies, setBuddies] = useState([]);


useEffect(() => {
fetchBuddies();
}, []);


async function fetchBuddies() {
const { data } = await supabase.from("password strength checker").select("*");
setBuddies(data || []);
}


async function addBuddy() {
if (!name || !goal) return;
await supabase.from("password strength checker").insert([{ name, goal, role: "user" }]);
setName("");
setGoal("");
fetchBuddies();
}


return (
<div className="p-10">
<h1 className="text-3xl font-bold mb-4">User Page</h1>
<input className="border p-2 mr-2" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
<input className="border p-2 mr-2" placeholder="Goal" value={goal} onChange={e => setGoal(e.target.value)} />
<button className="bg-blue-600 text-white px-4 py-2" onClick={addBuddy}>Submit</button>
<ul className="mt-6">
{buddies.map(b => <li key={b.id}>{b.name} - {b.goal}</li>)}
</ul>
</div>
);
}