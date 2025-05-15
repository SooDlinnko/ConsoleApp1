import React from "react";
import styles from "./StudentCard.module.css";

interface StudentCardProps {
    photo: string;
    name: string;
    surname: string;
    lessonsDone: number;
    lessonsTotal: number;
    subject: string;
    level: string;
    nextLesson: string;
}

const StudentCard: React.FC<StudentCardProps> = ({
    photo,
    name,
    surname,
    lessonsDone,
    lessonsTotal,
    subject,
    level,
    nextLesson,
}) => {
    return (
        <div className={styles.card}>
            <div className={styles.photoWrapper}>
                <img
                    src={photo}
                    alt={`${name} ${surname}`}
                    className={styles.photo}
                />
                <div className={styles.nameBlock}>
                    <span className={styles.name}>
                        {name} {surname}
                    </span>
                </div>
            </div>
            <div className={styles.details}>
                <p className={styles.lessonText}>
                    <strong>Занятия:</strong>
                    <span className={styles.lessonValue}>
                        {lessonsDone} / {lessonsTotal}
                    </span>
                </p>
                <p className={styles.subjectText}>
                    <strong>Предмет:</strong>
                    <span className={styles.subjectValue}>{subject}</span>
                </p>
                <p className={styles.levelText}>
                    <strong>Уровень:</strong>
                    <span className={styles.levelValue}>{level}</span>
                </p>
                <p className={styles.nextLessonText}>
                    <strong>Ближайшее занятие:</strong>
                    <span className={styles.nextLessonValue}>{nextLesson}</span>
                </p>
            </div>
        </div>
    );
};

export default StudentCard;
