import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-brand-ink text-zinc-300">
      <div className="grid w-full gap-8 px-5 py-12 sm:px-8 md:grid-cols-3 lg:px-12">
        <div>
          <h2 className="text-lg font-bold text-brand-white">
            Global Study Network Pvt. Ltd.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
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
              <Link to="/" className="hover:text-brand-panel">
                Home
              </Link>
            </li>
            <li>
              <Link to="/study-in-japan" className="hover:text-brand-panel">
                Study in Japan
              </Link>
            </li>
            <li>
              <Link to="/jlpt-n5" className="hover:text-brand-panel">
                JLPT N5 Classes
              </Link>
            </li>
            <li>
              <Link to="/appointments" className="hover:text-brand-panel">
                Book Counseling
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-brand-panel">
                Guides &amp; Blog
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-brand-panel">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-white">
            Kathmandu Office
          </h3>
          <p className="mt-3 flex items-start gap-2 text-sm text-zinc-300">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-panel" />
            <span>Putalisadak-28, Adwait Marg, Kathmandu, Nepal</span>
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm text-zinc-300">
            <Phone className="h-4 w-4 shrink-0 text-brand-panel" />
            <a href="tel:+9779744462547" className="hover:text-brand-panel">
              +977 974-4462547
            </a>
          </p>
          <div className="mt-2 flex items-start gap-2 text-sm text-zinc-300">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-panel" />
            <div className="flex flex-col gap-0.5">
              <a
                href="mailto:info@globalstudynetwork.edu.np"
                className="hover:text-brand-panel"
              >
                info@globalstudynetwork.edu.np
              </a>
              <a
                href="mailto:globalstudy005@gmail.com"
                className="text-xs text-zinc-400 hover:text-brand-panel"
              >
                globalstudy005@gmail.com
              </a>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-zinc-400">
            Open Sunday &ndash; Friday &bull; 7:00 AM &ndash; 5:00 PM
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-zinc-400">
        &copy; {new Date().getFullYear()} Global Study Network Pvt. Ltd. All rights reserved.
      </div>
    </footer>
  );
}
