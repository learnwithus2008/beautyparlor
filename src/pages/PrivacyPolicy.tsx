import { SEO } from '../components/common/SEO';
import { businessConfig } from '../config/business';

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy | Glory Beauty Studio"
        description="Read the privacy and demo data handling notice for the Glory Beauty Studio website proposal."
        path="/privacy-policy"
      />

      <section className="bg-ivory paper-tint pt-14 pb-12 sm:pt-20 sm:pb-14 border-b border-border-soft">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <p className="eyebrow">Information &amp; Transparency</p>
          <h1 className="heading-hero mt-4 text-ink">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted">
            Client proposal demo notice · Update with owner-approved legal terms before
            public launch.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 space-y-8 text-[15px] leading-[1.75] text-muted">
          <div className="rounded-2xl border border-champagne/55 bg-blush-bg/65 p-5 text-sm text-ink">
            <strong>Demo Mode Statement:</strong> This website is currently presented as a
            proposal demo for {businessConfig.displayName}. Information entered into the
            appointment or contact forms is previewed locally in your browser and is{' '}
            <strong>not transmitted, stored on a server, or shared</strong>.
          </div>

          <section className="space-y-2.5">
            <h2 className="font-serif text-3xl text-ink">1. Information We Handle</h2>
            <p>
              In demo mode, no personal data is collected or saved. When connected to a
              live production backend upon owner approval, enquiry forms may collect your
              name, Indian mobile number, optional email address, preferred service, and
              message solely to respond to your appointment enquiry.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-3xl text-ink">2. Third-Party Embeds &amp; Links</h2>
            <p>
              This website embeds Google Maps for directions to {businessConfig.address.full}{' '}
              and links out to Google&apos;s Business Profile for reviews. Google may set
              cookies or process connection metadata according to its own privacy policy
              when you load the map iframe or open external links.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-3xl text-ink">3. WhatsApp Enquiries</h2>
            <p>
              When you submit an appointment or contact enquiry, the website constructs a
              pre-filled WhatsApp message containing the details you entered and redirects
              you to WhatsApp so you can review the message before choosing whether to
              send it. No form data is stored on a server by this website.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-3xl text-ink">4. Imagery &amp; Authenticity</h2>
            <p>
              Illustrative demo imagery displayed on this proposal site is clearly
              labelled and does not depict actual customers, staff, or salon premises.
              Genuine salon photographs and owner-approved review excerpts will replace
              placeholders prior to public launch.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-3xl text-ink">5. Contact the Studio</h2>
            <p>
              For questions about visiting {businessConfig.displayName}, please call{' '}
              <a
                href={businessConfig.phone.href}
                className="font-semibold text-burgundy hover:underline underline-offset-4"
              >
                {businessConfig.phone.display}
              </a>{' '}
              or visit {businessConfig.address.full}.
            </p>
          </section>
        </article>
      </section>
    </>
  );
}
