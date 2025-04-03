/*import React from "react";
import "./TextButton.css"; 

interface TextButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  textColor?: string; 
  textStyle?: React.CSSProperties; 
}

const TextButton: React.FC<TextButtonProps> = ({
  onClick,
  children,
  disabled,
  textColor,
  textStyle,
}) => {
  const buttonClass = `textButton ${disabled ? "disabled" : ""}`;

  return (
    <button
      onClick={onClick}
      className={buttonClass}
      style={{ color: textColor, ...textStyle }} 
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default TextButton;
*/
