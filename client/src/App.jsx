import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import JlptClasses from './pages/JlptClasses.jsx';
import StudyInJapan from './pages/StudyInJapan.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-brand-white text-brand-ink">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/study-in-japan" element={<StudyInJapan />} />
            <Route path="/jlpt-n5" element={<JlptClasses />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
