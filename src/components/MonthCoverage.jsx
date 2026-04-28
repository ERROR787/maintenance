export function MonthCoverage({ breakdown, coveredMonths, pendingMonths }) {
  if (coveredMonths.length === 0) return null;

  const dueMonths = new Set(pendingMonths);

  return (
    <section className="month-coverage" aria-label="Months covered by selected amount">
      <p className="chips-label">Months covered</p>
      <div className="chip-list">
        {coveredMonths.map((month) => {
          const isDue = dueMonths.has(month);

          return (
            <span className={`month-chip month-chip--${isDue ? "due" : "advance"}`} key={month}>
              {month}
            </span>
          );
        })}
      </div>
      <p className="summary-note">{breakdown.summaryText}</p>
    </section>
  );
}
