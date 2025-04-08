import React from "react";
import styles from "./Button.module.css";
import clsx from "clsx";

type ButtonProps = {
    width?: string;
    height?: string;
    padding?: string;
    fontSize?: string;
    fontFamily?: string;
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "outlinePrimary" | "tertiary";
    textClassName?: string; // 👈 добавили новое пропс-свойство
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: React.FC<ButtonProps> = ({
    variant = "primary",
    disabled,
    children,
    className,
    textClassName, // 👈 принимаем здесь
    width,
    height,
    padding = "1px",
    fontSize,
    fontFamily,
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
                    fontSize,
                    fontFamily,
                } as React.CSSProperties
            }
            disabled={disabled}
            {...props}
        >
            <span className={textClassName}>{children}</span>
        </button>
    );
};
