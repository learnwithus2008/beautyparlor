import { useMemo, useState } from 'react';
import { SEO } from '../components/common/SEO';
import { SectionHeading } from '../components/common/SectionHeading';
import { ServiceGrid } from '../components/sections/ServiceGrid';
import { CTASection } from '../components/sections/CTASection';
import { EmptyState } from '../components/common/StatusStates';
import {
  confirmedServices,
  proposedServices,
  serviceCategories,
} from '../data/services';
import type { ServiceCategory } from '../types';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredConfirmed = useMemo(() => {
    if (activeCategory === 'all') return confirmedServices;
    return confirmedServices.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const filteredProposed = useMemo(() => {
    if (activeCategory === 'all') return proposedServices;
    return proposedServices.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const hasResults = filteredConfirmed.length > 0 || filteredProposed.length > 0;

  return (
    <>
      <SEO
        title="Services | Glory Beauty Studio, Balanagar Hyderabad"
        description="Explore haircut and hair care enquiries, facial clean-ups, eyebrow grooming, and proposed beauty services at Glory Beauty Studio in Balanagar."
        path="/services"
      />

      <section className="bg-ivory paper-tint pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-border-soft">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <p className="eyebrow inline-flex items-center gap-3">
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
            <span>Service Menu</span>
            <span className="h-px w-8 bg-champagne" aria-hidden="true" />
          </p>
          <h1 className="heading-hero mt-5 text-ink">
            A little care. A <em className="italic font-normal text-burgundy">beautiful</em>{' '}
            difference.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[15.5px] sm:text-lg leading-relaxed text-muted">
            Browse our confirmed everyday service categories below. Because pricing is
            not published on this demo, every card links to an enquiry request—just
            select a service to prefill your appointment form.
          </p>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
          >
            {serviceCategories.map((cat) => {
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-20">
          {!hasResults && (
            <EmptyState
              title="No services match this filter"
              description="Reset the filter to view all confirmed and proposed beauty studio categories."
              action={
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className="btn-secondary"
                >
                  Show All Services
                </button>
              }
            />
          )}

          {filteredConfirmed.length > 0 && (
            <div>
              <SectionHeading
                eyebrow="Research-Supported Categories"
                title="Everyday Beauty Essentials"
                description="Currently featured categories available for enquiry. Contact the studio to confirm current pricing and duration."
              />
              <div className="mt-10">
                <ServiceGrid
                  services={filteredConfirmed}
                  columns={3}
                  showExtendedDetails
                />
              </div>
            </div>
          )}

          {filteredProposed.length > 0 && (
            <div
              id="proposed"
              className="scroll-mt-24 rounded-3xl border border-champagne/45 bg-blush-bg/55 p-6 sm:p-10"
            >
              <SectionHeading
                eyebrow="Proposed Services Preview"
                title="Additional Categories Pending Owner Confirmation"
                description="These optional categories are disabled for live booking claims until verified by Glory Beauty Studio's owner. Enquire directly to check whether any service is offered."
              />
              <div className="mt-10">
                <ServiceGrid
                  services={filteredProposed}
                  columns={3}
                  showExtendedDetails
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection
        heading="Questions about pricing or availability?"
        description="Reach Glory Beauty Studio directly or send a preferred appointment enquiry."
      />
    </>
  );
}
