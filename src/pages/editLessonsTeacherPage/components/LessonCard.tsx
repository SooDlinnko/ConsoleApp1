import React, { useState } from "react";
import styles from "./LessonCard.module.css";

type Student = {
    id: number;
    photoUrl: string;
    fullName: string;
};

type LessonCardProps = {
    imageUrl: string;
    title: string;
    level: string;
    tasksCount: number;
    students?: Student[];
};

const LessonCard: React.FC<LessonCardProps> = ({
    imageUrl,
    title,
    level,
    tasksCount,
    students = [],
}) => {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [popupVisible, setPopupVisible] = useState(false); // Добавляем состояние для видимости окна

    const handleImageLoad = () => setImageLoaded(true);
    const handleImageError = () => setImageLoaded(false);

    const getInitials = (title: string) => {
        const words = title.trim().split(" ");
        return words.map((word) => word[0]?.toUpperCase() ?? "").join("");
    };

    const togglePopup = () => setPopupVisible((prev) => !prev);

    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <div className={styles.placeholder}>
                    <span className={styles.initials}>
                        {getInitials(title)}
                    </span>
                </div>
                <img
                    src={imageUrl}
                    alt=""
                    className={styles.image}
                    onLoad={handleImageLoad}
                    onError={handleImageError}
                    style={{ display: imageLoaded ? "block" : "none" }}
                />
            </div>
            <div className={styles.title}>{title}</div>
            <div className={styles.level}>{level}</div>
            <div className={styles.tasks}>{tasksCount} заданий</div>

            {students.length > 0 && (
                <div className={styles.studentsWrapper}>
                    <div className={styles.students} onClick={togglePopup}>
                        {" "}
                        {/* Обработчик клика для переключения окна */}
                        {students.slice(0, 3).map((student, index) => (
                            <img
                                key={student.id}
                                src={student.photoUrl}
                                alt="student"
                                className={styles.studentAvatar}
                                style={{
                                    right: `${index * 36}px`,
                                    zIndex: 10 + index,
                                }}
                            />
                        ))}
                    </div>

                    {/* Всплывающее окно по клику */}
                    {popupVisible && (
                        <div className={styles.studentsPopup}>
                            <div className={styles.popupScroll}>
                                {students.map((student, idx) => (
                                    <div
                                        key={student.id}
                                        className={styles.studentItem}
                                    >
                                        <img
                                            src={student.photoUrl}
                                            alt="student"
                                            className={styles.studentCircle}
                                        />
                                        <span className={styles.studentName}>
                                            {student.fullName}
                                        </span>
                                        {idx !== students.length - 1 && (
                                            <div className={styles.separator} />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default LessonCard;
