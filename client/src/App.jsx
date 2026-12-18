
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddMedicine from "./pages/AddMedicine";
import EditMedicine from "./pages/EditMedicine";
import MyMedicines from "./pages/MyMedicines";
import TodayMedicines from "./pages/TodayMedicines";
import PendingMedicines from "./pages/PendingMedicines";
import MedicineHistory from "./pages/MedicineHistory";
import HealthAlerts from "./pages/HealthAlerts";
import Reminders from "./pages/Reminders";
import HealthProfile from "./pages/HealthProfile";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-medicine" element={<AddMedicine />} />
        <Route path="/edit-medicine/:id" element={<EditMedicine />} />
        <Route path="/my-medicines" element={<MyMedicines />} />
        <Route path="/today-medicines" element={<TodayMedicines />} />
        <Route path="/pending-medicines" element={<PendingMedicines />} />
        <Route path="/medicine-history" element={<MedicineHistory />} />
        <Route path="/health-alerts" element={<HealthAlerts />} />
        <Route path="/reminders" element={<Reminders />} />
        <Route path="/health-profile" element={<HealthProfile />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
