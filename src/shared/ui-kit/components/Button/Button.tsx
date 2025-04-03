import React from "react";
import styles from "./Button.module.css";
import clsx from "clsx";

type ButtonProps = {
    width?: string;
    height?: string;
    padding?: string;
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "outlinePrimary" | "tertiary";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: React.FC<ButtonProps> = ({
    variant = "primary",
    disabled,
    children,
    className,
    width,
    height,
    padding = "1px",
    ...props
}) => {
    return (
        <button
            className={clsx(
                styles.button,
                styles[variant],
                { [styles.disabled]: disabled },
                className,
            )}
            style={
                {
                    "--button-width": width,
                    "--button-height": height,
                    "--button-padding": padding,
                } as React.CSSProperties
            }
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};
