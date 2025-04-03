import React, { useState } from "react";
import "./Toggle.css";

type ToggleProps = {
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
};

const Toggle: React.FC<ToggleProps> = ({
  defaultChecked = false,
  onChange,
}) => {
  const [isChecked, setIsChecked] = useState(defaultChecked);

  const handleChange = () => {
    setIsChecked(!isChecked);
    if (onChange) {
      onChange(!isChecked);
    }
  };

  return (
    <label className={`toggle ${isChecked ? "checked" : ""}`}>
      <input
        type="checkbox"
        className="toggle-input"
        checked={isChecked}
        onChange={handleChange}
      />
      <span className="toggle-slider"></span>
    </label>
  );
};

export default Toggle;
