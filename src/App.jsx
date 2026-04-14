import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Profile1 from "./pages/Profile1";
import Welcome from "./pages/Welcome";
import GoogleAuth from "./pages/GoogleAuth";
import Home from "./pages/Home";
import Network from "./pages/Network";

/* ✅ IMPORTANT: THESE MUST MATCH FILE NAMES EXACTLY */
import Jobs from "./pages/Jobs";
import Messages from "./pages/Messages";
import Events from "./pages/Events";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile-view" element={<Profile1 />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/google-auth" element={<GoogleAuth />} />
        <Route path="/home" element={<Home />} />
        <Route path="/network" element={<Network />} />

        {/* ✅ WORKING ROUTES */}
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/events" element={<Events />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;