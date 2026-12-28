import { useMemo, useState } from 'react';
import { SEO } from '../components/common/SEO';
import { GalleryGrid } from '../components/sections/GalleryGrid';
import { CTASection } from '../components/sections/CTASection';
import { EmptyState } from '../components/common/StatusStates';
import { enabledGalleryItems, galleryCategories } from '../data/gallery';
import type { GalleryCategory } from '../types';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');

  const availableCategories = useMemo(
    () =>
      galleryCategories.filter(
        (cat) =>
          cat.enabled &&
          (cat.id === 'all' ||
            enabledGalleryItems.some((item) => item.category === cat.id)),
      ),
    [],
  );

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return enabledGalleryItems;
    return enabledGalleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <SEO
        title="Gallery | Glory Beauty Studio, Balanagar Hyderabad"
        description="Browse the visual moodboard for Glory Beauty Studio in Balanagar, Hyderabad featuring hair care, skin care, makeup, and studio atmosphere inspiration."
        path="/gallery"
      />

      <section className="bg-ivory paper-tint pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-border-soft">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <p className="eyebrow inline-flex items-center gap-3">
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
            <span>Visual Moodboard</span>
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
          </p>
          <h1 className="heading-hero mt-5 text-ink">
            Beauty in every <em className="italic font-normal text-burgundy">detail</em>.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[15.5px] sm:text-lg leading-relaxed text-muted">
            All photographs shown below are illustrative demo imagery generated for
            this website proposal—not actual client or salon photographs. They can be
            replaced directly with owner-approved photography in{' '}
            <code className="rounded bg-blush-bg px-1.5 py-0.5 text-[13px] text-burgundy">
              public/images/
            </code>
            .
          </p>

          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
          >
            {availableCategories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[42px] rounded-full px-5 py-2 text-[13px] font-medium transition-colors ${
                    isSelected
                      ? 'bg-burgundy text-ivory border border-burgundy'
                      : 'bg-surface text-ink border border-border-soft hover:border-burgundy hover:text-burgundy'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {filteredItems.length > 0 ? (
            <GalleryGrid items={filteredItems} columns="masonry" />
          ) : (
            <EmptyState
              title="No images in this category"
              description="Choose another category to browse available illustrative imagery."
            />
          )}

          <p className="mt-12 text-center text-xs text-muted">
            Tip: Click any image to open the fullscreen lightbox. Use left/right arrow
            keys, swipe gestures, or Escape to navigate and close.
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
