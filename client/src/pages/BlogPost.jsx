import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import DOMPurify from 'dompurify';
import { format } from 'date-fns';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import { starterGuides } from '../data/starterGuides.js';
import { getPostBySlug } from '../services/api.js';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const loadPost = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await getPostBySlug(slug);
        if (!cancelled) {
          setPost(response.data);
        }
      } catch {
        if (cancelled) return;
        const fallback = starterGuides.find((item) => item.slug === slug);
        if (fallback) {
          setPost(fallback);
        } else {
          setError('The requested study guide could not be found.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadPost();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Sanitize HTML content safely with DOMPurify before rendering
  const sanitizedContent = useMemo(() => {
    if (!post?.content) return '';
    return DOMPurify.sanitize(post.content, {
      USE_PROFILES: { html: true },
    });
  }, [post?.content]);

  const articleJsonLd = useMemo(() => {
    if (!post) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      author: {
        '@type': 'Organization',
        name: 'Global Study Network Pvt. Ltd.',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Global Study Network Pvt. Ltd.',
      },
    };
  }, [post]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="h-8 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="mt-6 space-y-3">
          <div className="h-4 animate-pulse rounded bg-slate-200" />
          <div className="h-4 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200" />
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-brand-primary">Guide Not Found</h1>
        <p className="mt-2 text-sm text-brand-muted">
          {error || 'This article may have been moved or removed.'}
        </p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-brand-white hover:bg-brand-primary-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Guides
        </Link>
      </div>
    );
  }

  return (
    <article className="bg-brand-white py-14 sm:py-16">
      <SeoHead
        title={post.title}
        description={post.excerpt}
        canonical={`/blog/${post.slug}`}
        ogType="article"
        structuredData={articleJsonLd}
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:text-brand-accent-text"
        >
          <ArrowLeft className="h-4 w-4" />
          All Guides
        </Link>

        <header className="mt-6 border-b border-slate-200 pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-panel/40 px-3 py-1 font-semibold text-brand-ink">
              <Tag className="h-3.5 w-3.5" />
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-brand-muted">
              <Calendar className="h-3.5 w-3.5" />
              Published {format(new Date(post.publishedAt), 'MMMM d, yyyy')}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-brand-muted">
            {post.excerpt}
          </p>
        </header>

        {/* DOMPurify-sanitized HTML body */}
        <div
          className="article-prose mt-8"
          dangerouslySetInnerHTML={{ __html: sanitizedContent }}
        />

        {/* Counseling Callout */}
        <div className="mt-12 rounded-2xl bg-brand-primary p-7 text-brand-white">
          <h2 className="text-xl font-bold">Need Personalized Guidance for 2027?</h2>
          <p className="mt-2 text-sm text-slate-200">
            Book a free 1-on-1 counseling session at our Putalisadak-28, Kathmandu office
            to review your eligibility and JLPT N5 timeline.
          </p>
          <Link
            to="/appointments"
            className="mt-5 inline-flex items-center rounded-full bg-brand-panel px-5 py-3 text-sm font-bold text-brand-ink hover:bg-brand-panel-hover"
          >
            Book Counseling Appointment
          </Link>
        </div>
      </div>
    </article>
  );
}
