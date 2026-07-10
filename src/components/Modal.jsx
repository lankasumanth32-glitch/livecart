import "./Modal.css";
import { useEffect } from "react";

function Modal({ isOpen, onClose, children }) {
  useEffect(() => {
  if (isOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }

  return () => {
    document.body.style.overflow = "auto";
  };
}, [isOpen]);

  if (!isOpen) {
    return null;
  }

 return (
 <div
  className="modal-overlay"
  onClick={(event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }}
>
    <div className="modal-content">
      {children}

      <button onClick={onClose}>Close</button>
    </div>
  </div>
);
}

export default Modal;