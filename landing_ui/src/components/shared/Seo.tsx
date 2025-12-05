import React from 'react';
import { Helmet } from 'react-helmet-async';
import { type SEOProps } from '@/types';

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords,
  image,
  url
}) => {
  const defaultTitle = 'MindfulSpace - AI-Powered Mindfulness & Meditation';
  const defaultDescription = 'Transform your mental wellness with AI-powered mindfulness. Reduce stress, improve focus, and find inner peace with personalized meditation.';
  const defaultKeywords = 'mindfulness, meditation, mental health, wellness, AI, stress relief';
  const defaultImage = '/og-image.png';
  const defaultUrl = 'https://mindfulspace.app';

  const pageTitle = title ? `${title} | MindfulSpace` : defaultTitle;
  const pageDescription = description || defaultDescription;
  const pageKeywords = keywords || defaultKeywords;
  const pageImage = image || defaultImage;
  const pageUrl = url || defaultUrl;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={pageKeywords} />
      <meta name="author" content="MindfulSpace" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="robots" content="index, follow" />

      {/* Open Graph */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="MindfulSpace" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={pageImage} />
      <meta name="twitter:site" content="@mindfulspace" />
      <meta name="twitter:creator" content="@mindfulspace" />

      {/* Canonical */}
      <link rel="canonical" href={pageUrl} />

      {/* Favicon */}
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="manifest" href="/site.webmanifest" />

      {/* Theme Color */}
      <meta name="theme-color" content="#0ea5e9" />
      <meta name="msapplication-TileColor" content="#0ea5e9" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "MindfulSpace",
          "description": pageDescription,
          "url": pageUrl,
          "applicationCategory": "HealthApplication",
          "operatingSystem": "Web",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "ratingCount": "1247"
          }
        })}
      </script>
    </Helmet>
  );
};

export default SEO;