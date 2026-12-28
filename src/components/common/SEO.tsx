import { useEffect } from 'react';
import { businessConfig } from '../../config/business';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  includeLocalBusinessSchema?: boolean;
}

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SEO({
  title,
  description,
  path,
  noIndex,
  includeLocalBusinessSchema = false,
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    const shouldNoIndex = noIndex ?? !businessConfig.integrations.allowIndexing;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      shouldNoIndex ? 'noindex, nofollow' : 'index, follow',
    );

    const origin =
      businessConfig.integrations.siteUrl || window.location.origin;
    const canonicalUrl = `${origin.replace(/\/$/, '')}${path}`;
    upsertCanonical(canonicalUrl);

    // Open Graph
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', businessConfig.displayName);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', `${origin.replace(/\/$/, '')}/images/hero-portrait.jpg`);

    // Twitter
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const schemaId = 'glory-beauty-salon-jsonld';
    const existingScript = document.getElementById(schemaId);

    if (includeLocalBusinessSchema) {
      const schema: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'BeautySalon',
        name: businessConfig.name,
        description:
          'Neighbourhood beauty salon located in Raju Colony, Balanagar, Hyderabad offering hair care enquiries, facial clean-ups, and eyebrow grooming.',
        telephone: businessConfig.phone.display,
        hasMap: businessConfig.maps.profileUrl,
        openingHours: businessConfig.openingHours.schemaOpeningHours,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${businessConfig.address.line1}, ${businessConfig.address.line2}`,
          addressLocality: businessConfig.address.city,
          addressRegion: businessConfig.address.state,
          postalCode: businessConfig.address.postalCode,
          addressCountry: 'IN',
        },
        url: canonicalUrl,
      };

      const script = existingScript ?? document.createElement('script');
      script.id = schemaId;
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(schema);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, noIndex, includeLocalBusinessSchema]);

  return null;
}
