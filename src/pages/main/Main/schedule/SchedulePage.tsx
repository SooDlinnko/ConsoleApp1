import React from "react";
import styles from "./SchedulePage/SchedulePage.module.css";

export const SchedulePage: React.FC = () => {
    return (
        <div className={styles.wrapper}>
            <h1 className={styles.title}>Расписание</h1>
            <div className={styles.viewToggle}>
                <button className={styles.btn}>День</button>
                <button className={`${styles.btn} ${styles.active}`}>
                    Неделя
                </button>
            </div>
            <div className={styles.container}>
                <div className={styles.schedule}>
                    <div className={styles.header}>
                        <div></div>
                        {["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"].map(
                            (day) => (
                                <div className={styles.day} key={day}>
                                    {day}
                                </div>
                            ),
                        )}
                    </div>
                    <div className={styles.body}>
                        {Array.from({ length: 18 }, (_, i) => (
                            <div className={styles.row} key={i}>
                                <div className={styles.time}>{7 + i}:00</div>
                                {Array.from({ length: 7 }, (_, j) => (
                                    <div className={styles.cell} key={j}>
                                        {i === 5 && j === 1 && (
                                            <div
                                                className={`${styles.event} ${styles.blue}`}
                                            >
                                                Алексей Бирюков
                                            </div>
                                        )}
                                        {i === 14 && j === 1 && (
                                            <div
                                                className={`${styles.event} ${styles.beige}`}
                                            >
                                                Алексей Бирюков
                                            </div>
                                        )}
                                        {i === 2 && j === 3 && (
                                            <div
                                                className={`${styles.event} ${styles.green}`}
                                            >
                                                Алексей Бирюков
                                            </div>
                                        )}
                                        {i === 10 && j === 5 && (
                                            <div
                                                className={`${styles.event} ${styles.purple}`}
                                            >
                                                Алексей Бирюков
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.sidebar}>
                    <div className={styles.vocab}>
                        <h2>Словарь</h2>

                        <input value="Animals" className={styles.input} />

                        <textarea
                            value="Pig, Mouse, Horse, Elep..."
                            className={styles.input}
                        />
                    </div>
                    <div className={styles.progressBox}>
                        <p>Уроков в месяц осталось</p>
                        <div className={styles.progressBar}>
                            <div
                                className={styles.progress}
                                style={{ width: "60%" }}
                            ></div>
                        </div>
                        <p>3 / 5</p>
                    </div>

                    <button className={styles.materialBtn}>
                        Материал по урокам
                    </button>
                </div>
            </div>
        </div>
    );
};
