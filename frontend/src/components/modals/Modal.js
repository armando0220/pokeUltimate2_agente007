import React from 'react';


const Modal = ({ show, onClose, children }) => {
    if (!show) {
        return null;
    }

    return (
        <div className="modal-backdrop">
            <div className="modal">
                {children}
                <button onClick={onClose}>Cerrar</button>
            </div>
        </div>
    );
};

export default Modal;
