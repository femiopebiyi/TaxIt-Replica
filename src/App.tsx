import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import { Navbar } from './components/Navbar';
import { Individual } from "./pages/Individual";
import { Businesses } from "./pages/Businesses";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Individual />} />
        <Route path="/businesses" element={<Businesses />} />
      </Routes>
    </Router>
  );
}

export default App
