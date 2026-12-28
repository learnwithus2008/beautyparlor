import { CalendarCheck, PhoneCall, Sparkles, Store } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';

const steps = [
  {
    number: '01',
    icon: Sparkles,
    title: 'Choose your service',
    description:
      'Explore confirmed everyday services or note the grooming enquiry you would like to discuss.',
  },
  {
    number: '02',
    icon: CalendarCheck,
    title: 'Request an appointment',
    description:
      'Share your preferred date and time window online, or call +91 90103 83822 directly.',
  },
  {
    number: '03',
    icon: PhoneCall,
    title: 'Receive confirmation',
    description:
      'Wait for the studio to confirm availability—submitting a request does not automatically book a slot.',
  },
  {
    number: '04',
    icon: Store,
    title: 'Visit Glory Beauty Studio',
    description:
      'Drop by Raju Colony, Balanagar, opposite Balaji Medical (Ashish Mobile inside).',
  },
] as const;

export function AppointmentProcess() {
  return (
    <section
      aria-labelledby="process-heading"
      className="bg-blush-bg py-20 sm:py-24 border-y border-border-soft"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="How It Works"
          title={
            <span id="process-heading">
              Planning your visit is <em className="italic font-normal text-burgundy">simple</em>.
            </span>
          }
          description="Submitting an enquiry lets the studio know when you would like to visit. Appointments are only confirmed once Glory Beauty Studio responds."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-border-soft bg-surface p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl font-normal text-champagne leading-none">
                    {step.number}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blush-bg text-burgundy">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                </div>
                <h3 className="mt-5 font-serif text-[23px] leading-snug text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
