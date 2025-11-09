// src/components/ConfirmDeleteModal.jsx
const ConfirmDeleteModal = ({ onCancel, onConfirm }) => {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Delete comment</h2>
        <p>
          Are you sure you want to delete this comment? This will remove
          the comment and can’t be undone.
        </p>
        <div className="modal-actions">
          <button className="modal-btn cancel" onClick={onCancel}>
            NO, CANCEL
          </button>
          <button className="modal-btn delete" onClick={onConfirm}>
            YES, DELETE
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;
