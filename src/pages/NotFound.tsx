import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | Glory Beauty Studio"
        description="The page you were looking for could not be found."
        path="/404"
        noIndex
      />

      <section className="bg-ivory paper-tint min-h-[65vh] flex items-center justify-center py-20 px-4">
        <div className="max-w-lg text-center">
          <p className="font-serif text-7xl sm:text-8xl text-champagne leading-none">
            404
          </p>
          <h1 className="mt-4 font-serif text-4xl sm:text-5xl text-ink">
            Page not found
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            The page you visited isn&apos;t available. Return to the Glory Beauty Studio
            homepage to explore services, view timings, or request an appointment.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/" className="btn-primary">
              <Home className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link to="/services" className="btn-secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
