import { getFlatDue, getFlatLabel } from "../domain/flatLedger";
import { formatCurrency } from "../lib/formatters";

export function FlatInfoCard({ flat, monthlyRate }) {
  if (!flat) return null;

  const pendingMonths = flat.pendingMonths ?? [];
  const pendingText = pendingMonths.length > 0 ? pendingMonths.join(", ") : "All clear";

  return (
    <section className="info-panel" aria-label="Selected flat details">
      <h2>{getFlatLabel(flat)}</h2>
      <InfoRow label="Total Due" value={formatCurrency(getFlatDue(flat, monthlyRate))} tone="success" />
      <InfoRow label="Pending Months" value={pendingText} tone={pendingMonths.length > 0 ? "danger" : "success"} />
    </section>
  );
}

function InfoRow({ label, value, tone }) {
  return (
    <div className="info-row">
      <span>{label}</span>
      <strong className={tone ? `text-${tone}` : undefined}>{value}</strong>
    </div>
  );
}
