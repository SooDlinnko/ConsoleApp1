import React from "react";
import styles from "./SectionButton.module.css";
import clsx from "clsx";

type SectionButtonProps = {
    label: string;
    isActive: boolean;
    onClick: () => void;
};

const SectionButton: React.FC<SectionButtonProps> = ({
    label,
    isActive,
    onClick,
}) => {
    return (
        <button
            className={clsx(styles.button, { [styles.active]: isActive })}
            onClick={onClick}
        >
            {label}
        </button>
    );
};

export default SectionButton;
