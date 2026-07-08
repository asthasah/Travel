import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import NotFound from "./pages/NotFound";
import Planner from "./pages/Planner";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import SavedTrips from "./pages/SavedTrips";
import TripDetails from "./pages/TripDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/expenses" element={<Expenses/>}/>
        <Route path="/notfound" element={<NotFound/>}/> 
        <Route path="/planner" element={<Planner/>}/> 
        <Route path="/profile" element={<Profile/>}/> 
        <Route path="/register" element={<Register/>}/> 
        <Route path="/savedtrips" element={<SavedTrips />}/>
        <Route path="/tripdetails" element={<TripDetails />}/>
          </Routes>
    </BrowserRouter> 
  );
}

export default App;