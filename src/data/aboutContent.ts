/**
 * Copy for the About Us page.
 *
 * Search keywords this page targets, used naturally rather than repeated:
 *   "rent a cab in Anuradhapura", "cab service Anuradhapura", "rent a cab", "Anuradhapura cab service"
 */
import type { FaqItem, InfoCard, StoryBlock } from "../types/content";
import { formatRupees } from "../lib/formatters";
import { findCheapestDailyRate } from "../lib/vehicleFilters";
import { siteInfo } from "./siteInfo";
import { vehicles } from "./vehicles";

export const aboutPageMeta = {
  path: "/about-us",
  title: "About WagonCabs | Anuradhapura Cab Service & Rent a Cab",
  description:
    "WagonCabs is an Anuradhapura cab service. Rent a cab by the day, self-drive or with a driver, with clear daily rates and free pickup in town.",
};

export const storyBlocks: StoryBlock[] = [
  {
    heading: "A cab service built around a simple need",
    paragraphs: [
      "WagonCabs began with a simple need: a reliable, high-quality cab service in Anuradhapura that does not break the bank.",
      "We started this company so that residents and visitors alike can rent well-maintained vehicles at transparent prices, with no surprises when it is time to pay.",
    ],
    photoAltText:
      "A WagonCabs rental car parked at our base in Ganikulama, Anuradhapura",
    photoPlaceholderLabel: "Photo: our vehicles in Ganikulama",
  },
  {
    heading: "Rent a cab in Anuradhapura, your way",
    paragraphs: [
      "Whether you want to rent a cab for a single day or need a long-term rental, we offer flexible packages. Drive yourself, or hire one of our professional drivers.",
      "We provide free pickup within the town area, so your trip is stress-free from the moment you call.",
    ],
    photoAltText: "A WagonCabs hatchback ready for pickup in Anuradhapura",
    photoPlaceholderLabel: "Photo: a car ready for pickup",
  },
];

export const serviceOfferings: Omit<InfoCard, "icon">[] = [
  {
    title: "Daily rentals",
    description:
      "Rent a cab by the day. Every vehicle shows its rate per 24 hours, so you know the price before you ask.",
  },
  {
    title: "Long-term rentals",
    description:
      "Staying longer? Message us and we will put together a flexible package.",
  },
  {
    title: "Self-drive or with a driver",
    description:
      "Take the wheel yourself, or hire one of our professional drivers.",
  },
  {
    title: "Free town pickup",
    description:
      "We bring the car to you anywhere within the Anuradhapura town area.",
  },
];

export const reasonsToChooseUs: Omit<InfoCard, "icon">[] = [
  {
    title: "Transparent pricing",
    description:
      "Daily rates are shown on every vehicle. A refundable deposit or a vehicle title is the only security we ask for.",
  },
  {
    title: "Well-maintained vehicles",
    description:
      "Choose from 4-seat and 7-seat vehicles that are kept in good shape.",
  },
  {
    title: "Booking in minutes",
    description:
      "Pick a vehicle, message us on WhatsApp, and we arrange the rest.",
  },
  {
    title: "Easy to find",
    description:
      "We are based in Ganikulama, Anuradhapura, with free pickup anywhere in town.",
  },
];

export function buildFaqItems(): FaqItem[] {
  const cheapestDailyRate = formatRupees(findCheapestDailyRate(vehicles));
  const fullAddress = siteInfo.addressLines.join(" ");

  return [
    {
      question: "How do I rent a cab in Anuradhapura with WagonCabs?",
      answer:
        "Pick a vehicle on our home page, tap Book on WhatsApp, and we will confirm availability. On pickup day, bring your valid driving licence and the security deposit.",
    },
    {
      question: "Do you offer an Anuradhapura cab service with a driver?",
      answer:
        "Yes. You can drive yourself or hire one of our professional drivers. Tell us which you prefer when you message us.",
    },
    {
      question: "How much does it cost to rent a cab per day?",
      answer: `Rates start from ${cheapestDailyRate} per 24 hours. Each vehicle on our home page shows its own daily rate.`,
    },
    {
      question: "Is pickup really free?",
      answer: "Yes. We provide free pickup within the Anuradhapura town area.",
    },
    {
      question: "What do I need to rent a cab?",
      answer:
        "A valid driving licence, and a small refundable security deposit or a vehicle title. The person who signs the agreement is the primary renter and is responsible for the vehicle from pickup to drop-off.",
    },
    {
      question: "Can I rent a cab for more than one day?",
      answer:
        "Yes. We offer flexible packages for long-term rentals. Message us with your dates and we will suggest the best option.",
    },
    {
      question: "Where is WagonCabs located?",
      answer: `We are at ${fullAddress}.`,
    },
  ];
}
