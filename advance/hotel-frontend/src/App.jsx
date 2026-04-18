import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Hotels from './pages/Hotels';
import HotelDetail from './pages/HotelDetail';
import Bookings from './pages/Bookings';
import AdminPanel from './pages/AdminPanel';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotels/:id" element={<HotelDetail />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
      
      {/* Floating AI Agent */}
      <div style={{
          position: 'fixed', bottom: '20px', right: '20px', background: 'var(--primary)', 
          width: '60px', height: '60px', borderRadius: '50%', display: 'flex', 
          justifyContent: 'center', alignItems: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
          cursor: 'pointer', zIndex: 1000, fontSize: '2rem', border: '2px solid white'
      }} onClick={() => alert("LuxeAI Agent initialized. How can I assist your booking today?")}>
          🤖
      </div>
    </BrowserRouter>
  );
}

export default App;
