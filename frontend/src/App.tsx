import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b">
        <nav className="container flex items-center justify-between">
          <Link to="/" className="text-lg font-bold">IA03 Demo</Link>
          <div>
            <Link to="/login" className="mr-4 text-sm">Login</Link>
            <Link to="/signup" className="text-sm">Sign Up</Link>
          </div>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  );
}
