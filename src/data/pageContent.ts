import type { BookingStep, InfoCard, TrustPoint } from "../types/content";
import deposit from "../assets/deposit.png";
import license from "../assets/license.png";
import key from "../assets/key.png";

export const trustPoints: TrustPoint[] = [
  { title: "Free pickup", description: "Anywhere in town" },
  { title: "Clear daily rates", description: "Shown on every vehicle" },
  { title: "Self-drive or driver", description: "Your choice" },
  { title: "Refundable deposit", description: "Or a vehicle title" },
];

export const bookingSteps: BookingStep[] = [
  {
    stepNumber: 1,
    title: "Pick a vehicle",
    description:
      "Filter by seats and budget, then choose from the cars available today.",
  },
  {
    stepNumber: 2,
    title: "Message us on WhatsApp",
    description:
      "Tap Book on any card. Your chosen vehicle is already filled into the message.",
  },
  {
    stepNumber: 3,
    title: "Pick up and go",
    description:
      "We bring the car to you in town. Show your licence, leave the deposit, and drive.",
  },
];

export const rentalRequirements: InfoCard[] = [
  {
    icon: deposit,
    title: "Security deposit",
    description:
      "A small refundable deposit, or a vehicle title, held until the car is back.",
  },
  {
    icon: license,
    title: "Valid driving licence",
    description:
      "Keep it ready at pickup so we can get you on the road legally and safely.",
  },
  {
    icon: key,
    title: "One primary renter",
    description:
      "The person who signs the agreement is responsible for the vehicle from pickup to drop-off.",
  },
];

export const rentalPrinciples: Omit<InfoCard, "icon">[] = [
  {
    title: "Your journey, your vehicle",
    description:
      "Treat it like your own. By signing, you take the lead on its care for every mile of your trip.",
  },
  {
    title: "Peace of mind on the road",
    description:
      "If something goes wrong, stay safe and reach out. We work through repairs together under the agreed coverage.",
  },
];
