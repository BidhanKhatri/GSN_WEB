import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-brand-primary-dark text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <h2 className="text-lg font-bold text-brand-white">
            Global Study Network Pvt. Ltd.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Dedicated education consultancy guiding Nepali students toward accredited
            Japanese language schools, colleges, and universities with structured JLPT N5
            preparation.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-white">
            Quick Links
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-brand-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/study-in-japan" className="hover:text-brand-white">
                Study in Japan
              </Link>
            </li>
            <li>
              <Link to="/jlpt-n5" className="hover:text-brand-white">
                JLPT N5 Classes
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-brand-white">
                Contact &amp; Counseling
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-white">
            Kathmandu Office
          </h3>
          <p className="mt-3 flex items-start gap-2 text-sm text-slate-300">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
            <span>Putalisadak-28, Adwait Marg, Kathmandu, Nepal</span>
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Open Sunday &ndash; Friday &bull; 7:00 AM &ndash; 5:00 PM
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} Global Study Network Pvt. Ltd. All rights reserved.
      </div>
    </footer>
  );
}
