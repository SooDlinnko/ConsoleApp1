import React from "react";
import styles from "./TextButton.module.css";
import clsx from "clsx";

interface TextButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    width?: string;
    height?: string;
    padding?: string;
    children: React.ReactNode;
}

const TextButton: React.FC<TextButtonProps> = ({
    width,
    height,
    padding = "1px",
    children,
    className,
    disabled,
    onClick,
    ...props
}) => {
    return (
        <button
            onClick={onClick}
            className={clsx(
                styles.button,
                { [styles.disabled]: disabled },
                className,
            )}
            style={{
                width,
                height,
                padding,
            }}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};

export default TextButton;
