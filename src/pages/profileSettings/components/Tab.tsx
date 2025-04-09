import React from "react";

interface TabProps {
    label: string;
    onClick: () => void;
    active: boolean;
}

const Tab: React.FC<TabProps> = ({ label, onClick, active }) => {
    return (
        <div
            onClick={onClick}
            style={{
                cursor: "pointer",
                padding: "10px 20px",
                borderBottom: active ? "2px solid #000" : "none",
            }}
        >
            {label}
        </div>
    );
};

export default Tab;
