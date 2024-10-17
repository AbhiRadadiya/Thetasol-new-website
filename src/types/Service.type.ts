interface Services {
  serviceId: number;
  slug: string;
  service: string;
  heroTitle: string;
  heroDescription: string;
  ctaButtonText: string;
  headline: string;
  subServicesSection: SubServicesSection[];
}

interface SubServicesSection {
  headline: string;
  subHeadline: string;
  subServices: SubServices[];
}

interface SubServices {
  title: string;
  description: string;
}
