import { formatCurrency, pluralize } from "../lib/formatters";

export function buildAmountOptions(monthlyRate, maxMonths) {
  return Array.from({ length: maxMonths }, (_, index) => {
    const monthCount = index + 1;
    const amount = Number(monthlyRate) * monthCount;

    return {
      amount,
      monthCount,
      label: `${formatCurrency(amount)} - ${monthCount} ${pluralize(monthCount, "Month")}`,
    };
  });
}
