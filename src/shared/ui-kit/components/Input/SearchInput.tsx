import React from "react";
import "./Input.css";
import clsx from "clsx";

type SearchInputProps = {
    width?: string;
    height?: string;
    borderColor?: string;
    backgroundColor?: string;
    textStyle?: string;
    placeholder?: string;
    value?: string;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    icon?: React.ReactNode;
    iconOffsetRight?: string;
};

const SearchInput: React.FC<SearchInputProps> = ({
    width = "100%",
    height = "48px",
    borderColor = "#ffffff",
    backgroundColor = "#ffffff",
    textStyle = "body1",
    placeholder = "Поиск...",
    value = "",
    onChange,
    icon,
    iconOffsetRight = "10px",
}) => {
    return (
        <div className="input-container" style={{ width }}>
            <input
                className={clsx("input")}
                style={{
                    width: "100%",
                    height,
                    paddingLeft: "10px",
                    fontSize: `var(--${textStyle}-font-size)`,
                    lineHeight: `var(--${textStyle}-line-height)`,
                    fontFamily: `var(--font-family-text)`,
                    backgroundColor: backgroundColor,
                    borderColor: borderColor,
                }}
                type="text"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
            />
            {icon && (
                <span className="input-icon" style={{ right: iconOffsetRight }}>
                    {icon}
                </span>
            )}
        </div>
    );
};

export default SearchInput;
