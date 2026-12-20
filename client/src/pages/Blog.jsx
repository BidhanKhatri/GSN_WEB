import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { ArrowRight, BookOpen, Calendar } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import { starterGuides } from '../data/starterGuides.js';
import { getPosts } from '../services/api.js';

const CATEGORIES = ['All', 'Study in Japan', 'JLPT N5', 'Visa & COE', 'Student Life'];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadPosts = async () => {
      setLoading(true);
      try {
        const response = await getPosts(selectedCategory);
        if (cancelled) return;

        if (Array.isArray(response.data) && response.data.length > 0) {
          setPosts(response.data);
          setUsingFallback(false);
        } else {
          // Display curated starter guides until first posts are published to MongoDB
          const filtered =
            selectedCategory === 'All'
              ? starterGuides
              : starterGuides.filter((item) => item.category === selectedCategory);
          setPosts(filtered);
          setUsingFallback(true);
        }
      } catch {
        if (cancelled) return;
        const filtered =
          selectedCategory === 'All'
            ? starterGuides
            : starterGuides.filter((item) => item.category === selectedCategory);
        setPosts(filtered);
        setUsingFallback(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadPosts();
    return () => {
      cancelled = true;
    };
  }, [selectedCategory]);

  return (
    <div className="bg-brand-surface py-14 sm:py-16">
      <SeoHead
        title="Study in Japan Blog & JLPT N5 Guides"
        description="Read practical guides on Japan July & October 2027 student intakes, COE checklists, and JLPT N5 preparation from Global Study Network Pvt. Ltd."
        canonical="/blog"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-brand-panel px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-ink">
            Resources &amp; Guides
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl">
            Study in Japan &amp; JLPT N5 Guides
          </h1>
          <p className="mt-3 text-base leading-relaxed text-brand-muted">
            Actionable insights on student visa documentation, 2027 intake timelines, and
            Japanese language preparation written by our Kathmandu counselors.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-brand-primary text-brand-white shadow-sm'
                    : 'border border-slate-200 bg-brand-white text-brand-ink hover:border-brand-primary-light'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {usingFallback && !loading && (
          <p className="mt-4 text-xs text-brand-muted">
            Showing starter guides. Publish new articles via{' '}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-brand-ink">
              POST /api/posts
            </code>{' '}
            to manage live database content.
          </p>
        )}

        {/* Posts Grid */}
        {loading ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-brand-white p-6"
              />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-brand-white p-10 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-brand-muted" />
            <p className="mt-3 text-sm font-medium text-brand-ink">
              No guides found in the &ldquo;{selectedCategory}&rdquo; category yet.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post._id || post.slug}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-brand-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-brand-panel/35 px-3 py-1 font-semibold text-brand-ink">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-brand-muted">
                      <Calendar className="h-3.5 w-3.5" />
                      {format(new Date(post.publishedAt), 'MMM d, yyyy')}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-bold leading-snug text-brand-primary group-hover:text-brand-primary-light">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                    {post.excerpt}
                  </p>
                </div>

                <Link
                  to={`/blog/${post.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink group-hover:text-brand-accent-text"
                >
                  Read Full Guide
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
