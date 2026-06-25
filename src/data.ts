import { FAQItem } from "./types";

export const CUSTOMER_NAMES: string[] = [
  "Violet G.", "James T.", "Emily R.", "Michael B.", "Sarah K.",
  "Chris L.", "Ashley M.", "Daniel W.", "Jessica H.", "Ryan P.",
  "Amanda C.", "Tyler N.", "Brittany S.", "Joshua F.", "Megan D.",
  "Brandon E.", "Lauren A.", "Kevin O.", "Stephanie J.", "Nathan V.",
  "Sophia W.", "David M.", "Olivia C.", "Alexander K.", "Isabella B."
];

export const CLAIM_AMOUNTS: number[] = [600, 700, 750, 800, 850, 900, 950, 1000];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-deals",
    question: "Why do I need to complete the deals?",
    answer: "Our sponsors cover the costs of these premium reward coupons. When you complete their featured deals, they pay us a promotional commission, allowing us to distribute these high-value voucher codes back to our community!"
  },
  {
    id: "faq-duration",
    question: "How long does it take?",
    answer: "Most users complete the required 3-5 sponsored deals within 15 to 25 minutes. Some deals are quick questionnaires, while others might involve downloading a free app or signing up for a trial offer."
  },
  {
    id: "faq-cost",
    question: "Do I need to pay anything?",
    answer: "Many sponsored deals are entirely free (such as playing free mobile games, completing simple opinion surveys, or setting up a free trial). You are always in control and can choose the specific deals that fit your preferences."
  },
  {
    id: "faq-reward",
    question: "When and how do I receive my coupon?",
    answer: "Immediately after the required number of sponsored deals are verified, your unique Ticketmaster reward code will be unlocked. You will also receive an instant confirmation email containing step-by-step instructions on how to apply the voucher at checkout."
  }
];
