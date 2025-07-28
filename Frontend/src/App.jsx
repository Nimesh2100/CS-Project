import { Routes, Route } from "react-router-dom";
import Layout from "./Components/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashbord.jsx";
import AddFarm from "./pages/Addfarm";
import AdminDashboard from "./pages/AdminDashboard";
import TeaVarietyDetail from "./pages/TeaVarieties";
import ActivityCalendar from "./pages/ActivityCalendar";
import ProfileMenu from "./Components/ProfileMenu.jsx";
import Contact from "./Components/Contact.jsx"


function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="add-farm" element={<AddFarm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/tea-variety-detail" element={<TeaVarietyDetail />} />
        <Route path="activity" element={<ActivityCalendar />} />
        <Route path="profile-menu" element={<ProfileMenu/>}/>
        <Route path="contact" element={<Contact/>}/>
        
      </Route>
    </Routes>
  );
}

export default App;

