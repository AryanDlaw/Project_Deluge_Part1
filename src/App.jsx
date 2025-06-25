import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MapToggle from './components/MapToggle';

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold">MyApp</div>
      <div>
        <Link to="/" className="mr-4 hover:underline">Home</Link>
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>
      </div>
    </nav>
  );
}

function Landing() {
  return (
    <section className="flex flex-col items-center justify-center h-[80vh] bg-gradient-to-br from-blue-100 to-blue-300">
      <h1 className="text-5xl font-extrabold mb-4">Welcome to MyApp</h1>
      <p className="text-lg text-gray-700 mb-8">Your awesome landing page built with React & Tailwind CSS.</p>
      <Link to="/dashboard" className="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition">Go to Dashboard</Link>
    </section>
  );
}

function Dashboard() {
  return (
    <section className="flex flex-col items-center justify-center h-[80vh] bg-white">
      <h2 className="text-4xl font-bold mb-4 text-center w-full">Dashboard</h2>
      <p className="text-gray-600 mb-8 text-center w-full">This is your dashboard. Add your widgets and stats here!</p>
      <MapToggle />
    </section>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}