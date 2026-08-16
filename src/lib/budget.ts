import { budgetRanges } from "./content";

/**
 * Map a budget range string to an estimated pipeline value (INR).
 * Uses the midpoint of each range; "Not Sure" returns 0 (excluded from value).
 */
export function estimateValueFromBudget(budget?: string | null): number {
  if (!budget || budget === "Not Sure") return 0;
  switch (budget) {
    case "Under ₹50,000":
      return 25000;
    case "₹50,000 – ₹2 Lakhs":
      return 125000;
    case "₹2 Lakhs – ₹5 Lakhs":
      return 350000;
    case "₹5 Lakhs – ₹10 Lakhs":
      return 750000;
    case "₹10 Lakhs – ₹25 Lakhs":
      return 1750000;
    case "₹25 Lakhs+":
      return 2500000;
    default:
      return 0;
  }
}

export function isValidBudget(budget?: string): boolean {
  return !!budget && budgetRanges.includes(budget);
}
