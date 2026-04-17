import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Report from './pages/Report';
import HowItWorks from './pages/HowItWorks';
import About from './pages/About';
import Navbar from './components/Navbar';
import CrisisChatbot from './components/CrisisChatbot';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/report/:id" element={<Report />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/about" element={<About />} />
      </Routes>
      {/* Crisis Intelligence Chatbot — always visible on all pages */}
      <CrisisChatbot />
    </BrowserRouter>
  );
}

export default App;