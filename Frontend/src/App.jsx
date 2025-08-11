import { Routes, Route } from "react-router-dom";
import Layout from "./Components/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Signup from "./pages/Signup";
import Contact from "./pages/Contact";
import Journey from "./pages/Journey";
import AboutUs from "./pages/AboutUs";
import Dashboard from "./pages/Dashbord";
import AddFarm from "./pages/Addfarm";
import ViewStateDetails from "./pages/ViewStateDetails";
import ActivityCalendar from "./pages/ActivityCalendar";

import TeaDetail from './pages/TeaDetail';
import CropCare from './pages/CropCare';
import CropCareDetail from './pages/CropCareDetail';
import AdminDashboard from "./pages/AdminDashboard";
import AdminTeaVarities from "./pages/AdminTeaVarities";
import AdminCropCare from "./pages/AdminCropCare";
import AdminAddTeaVariety from "./pages/AdminAddTeaVariety";

// Import the new TeaVarH component
import TeaVarH from "./pages/TeaVarH";
import Live from "./pages/Live";  // import Live component
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="forgotpassword" element={<ForgotPassword />} />
        <Route path="signup" element={<Signup />} />
        <Route path="contact" element={<Contact />} />
        <Route path="journey" element={<Journey />} />
        <Route path="aboutUs" element={<AboutUs />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="add-farm" element={<AddFarm />} />
        <Route path="view-farm" element={<ViewStateDetails />} />
        <Route path="activity" element={<ActivityCalendar />} /> 
        <Route path="tea-varieties" element={<TeaVarH />} />  {/* Use TeaVarH here */}
        <Route path="live-chat" element={<Live />} />
        <Route path="teadetail" element={<TeaDetail />} />
        <Route path="cropcare" element={<CropCare />} />
        <Route path="cropcaredetail" element={<CropCareDetail />} />
        <Route path="admin" element={<AdminDashboard />} />
        <Route path="adminteavar" element={<AdminTeaVarities />} />
        <Route path="admincrop-care" element={<AdminCropCare />} />
        <Route path="admin-add-tea-variety" element={<AdminAddTeaVariety />} />        
      </Route>
    </Routes>
  );
}

export default App;
