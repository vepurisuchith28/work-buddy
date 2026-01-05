import { useEffect, useState } from "react";
import { supabase } from "../supabase";


export default function WorkerPage() {
const [tasks, setTasks] = useState([]);


useEffect(() => {
loadTasks();
}, []);


async function loadTasks() {
const { data } = await supabase
.from("password strength checker")
.select("*")
.eq("role", "user");
setTasks(data || []);
}


return (
<div className="p-10">
<h1 className="text-3xl font-bold mb-4">Worker Page</h1>
{tasks.map(t => (
<div key={t.id} className="border p-4 mb-2 rounded">
<p><strong>{t.name}</strong></p>
<p>Goal: {t.goal}</p>
</div>
))}
</div>
);
}