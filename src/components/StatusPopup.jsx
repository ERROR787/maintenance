import { Modal } from "./Modal";

export function StatusPopup({ status, onClose }) {
  const isSuccess = status?.type === "success";

  return (
    <Modal open={Boolean(status)} title={status?.title ?? ""} onClose={onClose}>
      {status ? (
        <div className="status-popup">
          <div className={`status-icon status-icon--${isSuccess ? "success" : "cancelled"}`}>
            {isSuccess ? "OK" : "!"}
          </div>
          <p>{status.message}</p>
          <button className="button button--primary" type="button" onClick={onClose}>
            Okay
          </button>
        </div>
      ) : null}
    </Modal>
  );
}
