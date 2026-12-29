import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Global Study Network Pvt. Ltd.';
const DEFAULT_SITE_URL =
  (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '') ||
  'https://globalstudynetwork.edu.np';
const DEFAULT_DESCRIPTION =
  'Global Study Network Pvt. Ltd. in Putalisadak-28, Adwait Marg, Kathmandu, Nepal — trusted Study in Japan consultancy for July & October 2027 intakes and JLPT N5 language classes.';

export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Global Study Network Pvt. Ltd.',
  url: DEFAULT_SITE_URL,
  email: 'info@globalstudynetwork.edu.np',
  telephone: '+977-9744462547',
  description: DEFAULT_DESCRIPTION,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Putalisadak-28, Adwait Marg',
    addressLocality: 'Kathmandu',
    addressRegion: 'Bagmati',
    addressCountry: 'NP',
  },
  areaServed: 'Nepal',
  knowsAbout: [
    'Study in Japan',
    'JLPT N5 Language Classes',
    'Japan Student Visa & COE Processing',
  ],
};

/**
 * Reusable SEO metadata & JSON-LD structured data component.
 */
export default function SeoHead({
  title,
  description = DEFAULT_DESCRIPTION,
  canonical,
  ogType = 'website',
  ogImage = `${DEFAULT_SITE_URL}/og-banner.jpg`,
  structuredData,
}) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const canonicalUrl = canonical
    ? canonical.startsWith('http')
      ? canonical
      : `${DEFAULT_SITE_URL}${canonical}`
    : undefined;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      {ogImage && <meta property="og:image" content={ogImage} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />

      {/* JSON-LD Structured Data */}
      {structuredData && (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      )}
    </Helmet>
  );
}
