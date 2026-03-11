// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './components/Home'
import Sobre from './components/About'
import Contato from './components/Contact'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Sobre />} />
        <Route path="/contact" element={<Contato />} />
      </Routes>
    </BrowserRouter>
  );
}
