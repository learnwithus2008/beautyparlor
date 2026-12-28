import type { ServiceItem } from '../../types';
import { ServiceCard } from './ServiceCard';

interface ServiceGridProps {
  services: ServiceItem[];
  columns?: 2 | 3;
  showExtendedDetails?: boolean;
}

export function ServiceGrid({
  services,
  columns = 3,
  showExtendedDetails = false,
}: ServiceGridProps) {
  const colClass =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={`grid ${colClass} gap-6 lg:gap-7`}>
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
          showExtendedDetails={showExtendedDetails}
        />
      ))}
    </div>
  );
}
