import { pluralize } from "../lib/formatters";

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function parseMonthYear(monthYear) {
  const [monthName, yearText] = monthYear.split(" ");
  const monthIndex = MONTH_NAMES.indexOf(monthName);
  return new Date(Number(yearText), monthIndex, 1);
}

export function formatMonthYear(date) {
  return `${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
}

export function addMonths(date, monthCount) {
  return new Date(date.getFullYear(), date.getMonth() + monthCount, 1);
}

export function generateMonthsList(startMonth, count) {
  const startDate = typeof startMonth === "string" ? parseMonthYear(startMonth) : startMonth;

  return Array.from({ length: count }, (_, index) => formatMonthYear(addMonths(startDate, index)));
}

export function getCurrentMonth(referenceDate = new Date()) {
  return formatMonthYear(new Date(referenceDate.getFullYear(), referenceDate.getMonth(), 1));
}

export function getFirstAdvanceMonth(pendingMonths, referenceDate = new Date()) {
  if (!pendingMonths.length) return getCurrentMonth(referenceDate);

  const lastPendingMonth = pendingMonths[pendingMonths.length - 1];
  return formatMonthYear(addMonths(parseMonthYear(lastPendingMonth), 1));
}

export function calculateCoveredMonths({ amount, monthlyRate, pendingMonths, referenceDate = new Date() }) {
  const rate = Number(monthlyRate || 0);
  if (rate <= 0) return [];

  const monthCount = Math.floor(Number(amount || 0) / rate);

  if (monthCount <= 0) return [];

  const dueMonths = [...(pendingMonths ?? [])];
  if (dueMonths.length >= monthCount) return dueMonths.slice(0, monthCount);

  const advanceCount = monthCount - dueMonths.length;
  const firstAdvanceMonth = getFirstAdvanceMonth(dueMonths, referenceDate);
  const advanceMonths = generateMonthsList(firstAdvanceMonth, advanceCount + 24).filter(
    (month) => !dueMonths.includes(month),
  );

  return [...dueMonths, ...advanceMonths.slice(0, advanceCount)];
}

export function getCoverageBreakdown(coveredMonths, pendingMonths) {
  const pending = new Set(pendingMonths ?? []);
  const dueCount = coveredMonths.filter((month) => pending.has(month)).length;
  const advanceCount = coveredMonths.length - dueCount;

  return {
    advanceCount,
    dueCount,
    summaryText: `${dueCount} ${pluralize(dueCount, "due month")} and ${advanceCount} ${pluralize(
      advanceCount,
      "advance month",
    )} covered.`,
  };
}
