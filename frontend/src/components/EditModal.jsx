import React from "react";

export default function EditModal({ open, title, children, onClose }) {
  if (!open) return null;
 
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <button className="modal-close" onClick={onClose}>×</button>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}
