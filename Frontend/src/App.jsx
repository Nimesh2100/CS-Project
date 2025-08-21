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
import Contact from "./Components/Contact.jsx";
import ForgotPassword from "./pages/ForgotPassword";
import Journey from "./pages/Journey";
import AboutUs from "./pages/AboutUs";
import ViewStateDetails from "./pages/ViewStateDetails";
import TeaVar from "./pages/TeaVar";
import TeaDetail from './pages/TeaDetail';
import CropCare from './pages/CropCare';
import CropCareDetail from './pages/CropCareDetail';
import AdminTeaVarities from "./pages/AdminTeaVarities";
import AdminCropCare from "./pages/AdminCropCare";
import AdminAddTeaVariety from "./pages/AdminAddTeaVariety";
import FarmerGuide from "./pages/FarmerGuide"; //  Import FarmerGuide
import LandPreparation from "./pages/LandPreparation";
import TeaNursery from "./pages/TeaNursery";
import TeaPruning from "./pages/TeaPruning";
import TeaPlucking from "./pages/TeaPlucking";

// Import the new TeaVarH component
import TeaVarH from "./pages/TeaVarH";
import FarmerGuideH from "./pages/FarmerGuideH"; //  Import FarmerGuide for Home page
import Live from "./pages/Live";  // import Live componen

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
        <Route path="/farmer-guide" element={<FarmerGuideH />} />    
        <Route path="/farmer-guide" element={<FarmerGuide />} />  
        <Route path="/land-preparation" element={<LandPreparation />} />  
        <Route path="/tea-nursery" element={<TeaNursery />} />
        <Route path="/tea-pruning" element={<TeaPruning />} />
        <Route path="/tea-plucking" element={<TeaPlucking />} />

      </Route>
    </Routes>
  );
}

export default App;
