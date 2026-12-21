export interface TrustPoint {
  title: string;
  description: string;
}

export interface BookingStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface InfoCard {
  icon: ImageMetadata;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** One text-and-photo row on the About page. */
export interface StoryBlock {
  heading: string;
  paragraphs: string[];
  photoAltText: string;
  photoPlaceholderLabel: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}
