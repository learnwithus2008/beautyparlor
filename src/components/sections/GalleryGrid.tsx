import { useState } from 'react';
import { Expand } from 'lucide-react';
import type { GalleryItem } from '../../types';
import { GalleryLightbox } from './GalleryLightbox';

interface GalleryGridProps {
  items: GalleryItem[];
  columns?: 'masonry' | 'preview';
}

export function GalleryGrid({ items, columns = 'masonry' }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (columns === 'preview') {
    return (
      <>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
          {items.map((item, index) => (
            <figure
              key={item.id}
              className={`group relative overflow-hidden rounded-2xl border border-border-soft bg-blush-bg ${
                index === 0 ? 'col-span-2 lg:col-span-1 lg:row-span-2 aspect-[4/3] lg:aspect-auto' : 'aspect-[4/3]'
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open image: ${item.title}`}
                className="relative block h-full w-full text-left focus-visible:outline-2"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/5 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-burgundy opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
                <figcaption className="absolute bottom-0 left-0 right-0 p-4 text-ivory opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-dusty-rose">
                    {item.categoryLabel} · Illustrative
                  </span>
                  <span className="mt-0.5 block font-serif text-lg sm:text-xl leading-snug">
                    {item.title}
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>

        <GalleryLightbox
          items={items}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChangeIndex={setActiveIndex}
        />
      </>
    );
  }

  return (
    <>
      <div className="columns-2 lg:columns-3 gap-3 sm:gap-6 space-y-3 sm:space-y-6">
        {items.map((item, index) => {
          const aspectClass =
            item.aspect === 'tall'
              ? 'aspect-[3/4]'
              : item.aspect === 'portrait'
                ? 'aspect-[4/5]'
                : 'aspect-[4/3]';

          return (
            <figure
              key={item.id}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-border-soft bg-blush-bg"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View ${item.title} in fullscreen`}
                className={`relative block w-full overflow-hidden text-left ${aspectClass}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/92 text-burgundy opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
                {item.isIllustrative && (
                  <span className="hidden min-[360px]:inline-block absolute top-2.5 left-2.5 sm:top-3 sm:left-3 rounded-full bg-ivory/88 px-2 py-0.5 text-[9.5px] sm:text-[10px] font-medium text-muted backdrop-blur-sm">
                    Illustrative
                  </span>
                )}
                <figcaption className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-4 text-ivory translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-dusty-rose">
                    {item.categoryLabel}
                  </span>
                  <span className="block font-serif text-lg sm:text-xl leading-snug">
                    {item.title}
                  </span>
                </figcaption>
              </button>
            </figure>
          );
        })}
      </div>

      <GalleryLightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
