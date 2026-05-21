import React from "react";

export default function ConfirmModal({ open, title, onCancel, onConfirm }) {
  if (!open) return null;
 
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{title}</h3>
        <p>Are you sure you want to delete this item?</p>
        <div className="modal-actions">
          <button onClick={onCancel}>Cancel</button>
          <button className="danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}
