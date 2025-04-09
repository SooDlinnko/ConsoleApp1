import React, { useState } from "react";
import Tab from "./Tab";
import TabPanel from "./TabPanel";
import ProfileSettings from "./ProfileSettings";
import SystemSettings from "./SystemSettings";
import PaymentSettings from "./PaymentSettings";

type TabType = "profile" | "system" | "payment";

const Tabs: React.FC = () => {
    const [activeTab, setActiveTab] = useState<TabType>("profile");

    const handleTabClick = (tab: TabType) => {
        setActiveTab(tab);
    };

    return (
        <div>
            <div style={{ display: "flex", borderBottom: "1px solid #ddd" }}>
                <Tab
                    label="Настройки профиля"
                    onClick={() => handleTabClick("profile")}
                    active={activeTab === "profile"}
                />
                <Tab
                    label="Настройки системы"
                    onClick={() => handleTabClick("system")}
                    active={activeTab === "system"}
                />
                <Tab
                    label="Оплата"
                    onClick={() => handleTabClick("payment")}
                    active={activeTab === "payment"}
                />
            </div>

            <TabPanel active={activeTab === "profile"}>
                <ProfileSettings />
            </TabPanel>

            <TabPanel active={activeTab === "system"}>
                <SystemSettings />
            </TabPanel>

            <TabPanel active={activeTab === "payment"}>
                <PaymentSettings />
            </TabPanel>
        </div>
    );
};

export default Tabs;
