import { formatCurrency } from "../lib/formatters";
import { Modal } from "./Modal";

export function ConfirmationModal({ receipt, onCancel, onConfirm }) {
  return (
    <Modal open={Boolean(receipt)} title="Confirm Payment" onClose={onCancel}>
      {receipt ? (
        <>
          <div className="detail-list">
            <DetailRow label="Flat No & Name" value={receipt.flatLabel} />
            <DetailRow label="Months" value={receipt.coveredMonths.join(", ")} />
            <DetailRow label="Amount" value={formatCurrency(receipt.amount)} highlight />
            <DetailRow label="Payment Mode" value={receipt.paymentMethod} />
            <DetailRow label="Collected By" value={receipt.collectedBy} />
          </div>

          <div className="modal-actions">
            <button className="button button--muted" type="button" onClick={onCancel}>
              Cancel
            </button>
            <button className="button button--primary" type="button" onClick={onConfirm}>
              Confirm
            </button>
          </div>
        </>
      ) : null}
    </Modal>
  );
}

function DetailRow({ label, value, highlight = false }) {
  return (
    <div className="detail-row">
      <span>{label}</span>
      <strong className={highlight ? "detail-row__highlight" : undefined}>{value}</strong>
    </div>
  );
}
