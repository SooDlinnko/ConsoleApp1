import React from "react";

interface TabPanelProps {
    children: React.ReactNode;
    active: boolean;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, active }) => {
    return (
        <div
            style={{
                display: active ? "block" : "none",
                padding: "20px",
                border: "1px solid #ddd",
                borderTop: "none",
            }}
        >
            {children}
        </div>
    );
};

export default TabPanel;
