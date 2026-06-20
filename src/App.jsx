import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Landing } from './Components/Landing';




export default function App() {
  return (
    <Routes>

      {/* ── PUBLIC ROUTES (no nav/header) ── */}
      <Route path="/" element={<Landing />} />

    </Routes>
  );
}