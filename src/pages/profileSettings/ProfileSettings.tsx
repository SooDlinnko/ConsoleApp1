import React from "react";
import Tabs from "./components/Tabs";
import BlockDescription from "./components/BlockDescription";
import styles from "./ProfileSettings.module.css";
const ProfileSettings: React.FC = () => {
    return (
        <div className={styles.ProfileSettings}>
            <BlockDescription />
            <Tabs />
        </div>
    );
};

export default ProfileSettings;
