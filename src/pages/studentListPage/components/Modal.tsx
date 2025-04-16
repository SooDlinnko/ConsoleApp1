import React, { useState } from "react";
import Input from "../../../shared/ui-kit/components/Input/Input";
import styles from "./Modal.module.css";
import IconClose from "../../../../src/assets/icons/icon-close.svg";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

const Modal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
    const [email, setEmail] = useState("");

    if (!isOpen) return null;

    const handleClose = () => {
        onClose();
    };

    const handleClickInsideModal = (e: React.MouseEvent) => {
        e.stopPropagation();
    };

    const handleSend = () => {
        console.log("Отправка email:", email);
    };

    return (
        <div className={styles.modalOverlay} onClick={handleClose}>
            <div className={styles.modal} onClick={handleClickInsideModal}>
                <div className={styles.modalHeader}>
                    <h2>ПРИГЛАШЕНИЕ СТУДЕНТА</h2>
                    <img
                        className={styles.modalClose}
                        src={IconClose}
                        alt="Закрыть"
                        onClick={handleClose}
                    />
                </div>
                <div className={styles.modalContent}>
                    <div className={styles.inputContainer}>
                        <Input
                            placeholder="Электронная почта студента"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="text"
                        />
                    </div>
                    <button className={styles.modalButton} onClick={handleSend}>
                        Отправить
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Modal;
