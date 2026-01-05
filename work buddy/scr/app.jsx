import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AdminPage from "./pages/AdminPage";
import WorkerPage from "./pages/WorkerPage";
import UserPage from "./pages/UserPage";


export default function App() {
return (
<Router>
<Routes>
<Route path="/" element={<Navigate to="/user" />} />
<Route path="/user" element={<UserPage />} />
<Route path="/worker" element={<WorkerPage />} />
<Route path="/admin" element={<AdminPage />} />
</Routes>
</Router>
);
}