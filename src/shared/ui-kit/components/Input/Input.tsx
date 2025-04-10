import React, { useState } from "react";
import "./Input.css";
import IconEyeOpen from "../../../../src/assets/icons/icon-eye-open.svg"; //"/assets/icons/icon-eye-open.svg";
import IconEyeClosed from "../../../../src/assets/icons/icon-eye-closed.svg";

type InputProps = {
    styleType?: string;
    width?: string;
    height?: string;
    leftPadding?: string;
    placeholder?: string;
    value?: string;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    type?: "text" | "password";
    icon?: React.ReactNode;
};

const Input: React.FC<InputProps> = ({
    styleType = "body1",
    width = "100%",
    height = "48px",
    leftPadding = "10px",
    placeholder = "Введите текст",
    value = "",
    onChange,
    type = "text",
    icon = null,
}) => {
    const [showPassword, setShowPassword] = useState(false);

    const handlePasswordToggle = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="input-container" style={{ width }}>
            <input
                className="input"
                style={{
                    width: "100%",
                    height,
                    paddingLeft: leftPadding,
                    fontSize: `var(--${styleType}-font-size)`,
                    fontFamily: `var(--font-family-text)`,
                    lineHeight: `var(--${styleType}-line-height)`,
                }}
                type={
                    type === "password" && !showPassword ? "password" : "text"
                }
                value={value}
                onChange={onChange}
                placeholder={placeholder}
            />

            {type === "password" && (
                <span className="eye-icon" onClick={handlePasswordToggle}>
                    <img
                        src={showPassword ? IconEyeOpen : IconEyeClosed}
                        alt={showPassword ? "Скрыть пароль" : "Показать пароль"}
                    />
                </span>
            )}
            {icon && <span className="input-icon">{icon}</span>}
        </div>
    );
};

export default Input;
