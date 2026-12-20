import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import SmoothScrollProvider from './components/SmoothScrollProvider.jsx';
import Appointments from './pages/Appointments.jsx';
import Blog from './pages/Blog.jsx';
import BlogPost from './pages/BlogPost.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import JlptClasses from './pages/JlptClasses.jsx';
import ProgramDetail from './pages/ProgramDetail.jsx';
import StudyInJapan from './pages/StudyInJapan.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <div className="flex min-h-screen flex-col bg-brand-surface text-brand-ink">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/study-in-japan" element={<StudyInJapan />} />
              <Route path="/jlpt-n5" element={<JlptClasses />} />
              <Route path="/programs/:slug" element={<ProgramDetail />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}
