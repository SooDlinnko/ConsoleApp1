import React from "react";
import ButtonChange from "./ButtonChange.tsx";
import Input from "../../../shared/ui-kit/components/Input/Input";
import { Button } from "../../../shared/ui-kit/components/Button/Button";
import styles from "../ProfileSettings.module.css";

const ProfileSettings: React.FC = () => {
    return (
        <div className={styles.ProfileSettingsBlock}>
            <ButtonChange />
            <label>
                <p>Фамилия</p>
                <Input></Input>
            </label>
            <label>
                <p>Имя</p>
                <Input></Input>
            </label>
            <label>
                <p>Отчество</p>
                <Input></Input>
            </label>
            <label>
                <p>Номер телефона</p>
                <Input></Input>
            </label>
            <label>
                <p>Электонная почта</p>
                <Input></Input>
            </label>
            <Button>Сохранить</Button>
        </div>
    );
};

export default ProfileSettings;
