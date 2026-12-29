import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import SitePreloader from './components/SitePreloader.jsx';
import SmoothScrollProvider from './components/SmoothScrollProvider.jsx';
import Home from './pages/Home.jsx';

// Lazy-load secondary routes so the initial homepage JS bundle stays lean and parses fast
const Appointments = lazy(() => import('./pages/Appointments.jsx'));
const Blog = lazy(() => import('./pages/Blog.jsx'));
const BlogPost = lazy(() => import('./pages/BlogPost.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const JlptClasses = lazy(() => import('./pages/JlptClasses.jsx'));
const ProgramDetail = lazy(() => import('./pages/ProgramDetail.jsx'));
const StudyInJapan = lazy(() => import('./pages/StudyInJapan.jsx'));

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-brand-surface">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#007A42]/20 border-t-[#007A42]" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <SitePreloader />
        <div className="flex min-h-screen flex-col bg-brand-surface text-brand-ink">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<RouteFallback />}>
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
            </Suspense>
          </main>
          <Footer />
        </div>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}
