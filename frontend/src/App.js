import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navigation from "./components/Navigation";
import Dashboard from "./pages/Dashboard";
import ReportForm from "./pages/ReportForm";
import AssignEmergency from "./pages/AssignEmergency";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/report" element={<ReportForm />} />
        <Route path="/assign-emergency" element={<AssignEmergency />} />
      </Routes>
    </Router>
  );
}

export default App;
