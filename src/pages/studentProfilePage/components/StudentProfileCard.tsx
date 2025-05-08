import React from "react";
import styles from "./StudentProfileCard.module.css";
import addPhotoIcon from "../../../assets/icons/icon-add-plus.svg";

interface StudentProfileCardProps {
    name: string;
    gender: string;
    age: string;
    email: string;
    phone: string;
    level: string;
    photoUrl?: string;
}

const StudentProfileCard: React.FC<StudentProfileCardProps> = ({
    name,
    gender,
    age,
    email,
    phone,
    level,
    photoUrl = addPhotoIcon,
}) => {
    return (
        <div className={styles.profileCard}>
            <div className={styles.photoWrapper}>
                <div className={styles.photoBox}>
                    {/* <img
                        src={addPhotoIcon}
                        alt="Фото студента"
                        className={styles.profilePhoto}
                    /> */}
                </div>
            </div>
            <div className={styles.details}>
                <div className={styles.name}>{name}</div>
                <p className={styles.info}>
                    <span className={styles.label}>Пол</span>
                    <span>{gender}</span>
                </p>
                <p className={styles.info}>
                    <span className={styles.label}>Возраст</span>
                    <span>{age}</span>
                </p>
                <p className={styles.info}>
                    <span className={styles.label}>Почта</span>
                    <span>{email}</span>
                </p>
                <p className={styles.info}>
                    <span className={styles.label}>Телефон</span>
                    <span>{phone}</span>
                </p>
                <p className={styles.info}>
                    <span className={styles.label}>Уровень</span>
                    <span>{level}</span>
                </p>
            </div>
        </div>
    );
};

export default StudentProfileCard;
