import React, { useState } from "react";
import styles from "./SchedulePage.module.css";

const getMarchDays = () => {
    const daysInMonth = 31;
    const startDay = new Date(2025, 2, 1).getDay(); // Воскресенье = 0
    const normalizedStartDay = (startDay + 6) % 7; // Преобразуем так, чтобы ПН = 0

    const daysArray = [];

    const totalCells = Math.ceil((normalizedStartDay + daysInMonth) / 7) * 7;

    for (let i = 0; i < totalCells; i++) {
        const dayNumber = i - normalizedStartDay + 1;
        const isCurrentMonth = dayNumber > 0 && dayNumber <= daysInMonth;
        daysArray.push(isCurrentMonth ? dayNumber : null);
    }

    return daysArray;
};

export const SchedulePage: React.FC = () => {
    const [view, setView] = useState<"month" | "week">("week");

    return (
        <div className={styles.wrapper}>
            <h1 className={styles.title}>Расписание</h1>

            <div className={styles.topBar}>
                <div className={styles.dateNav}>
                    <button>{"<"}</button>
                    <span>Март 2025</span>
                    <button>{">"}</button>
                </div>
                <div className={styles.toggle}>
                    <button
                        className={view === "month" ? styles.active : ""}
                        onClick={() => setView("month")}
                    >
                        Месяц
                    </button>
                    <button
                        className={view === "week" ? styles.active : ""}
                        onClick={() => setView("week")}
                    >
                        Неделя
                    </button>
                </div>
            </div>

            <div className={styles.container}>
                <div className={styles.schedule}>
                    <div
                        className={view === "week" ? styles.body : styles.bodyM}
                    >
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
                        {view === "week" &&
                            Array.from({ length: 18 }, (_, i) => (
                                <div className={styles.row} key={i}>
                                    <div className={styles.time}>
                                        {7 + i}:00
                                    </div>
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

                        {view === "month" &&
                            Array.from(
                                { length: getMarchDays().length / 7 },
                                (_, rowIndex) => (
                                    <div
                                        className={styles.rowMonth}
                                        key={rowIndex}
                                    >
                                        <div className={styles.time}></div>
                                        {Array.from(
                                            { length: 7 },
                                            (_, colIndex) => {
                                                const index =
                                                    rowIndex * 7 + colIndex;
                                                const day =
                                                    getMarchDays()[index];

                                                return (
                                                    <div
                                                        className={
                                                            styles.cellMonth
                                                        }
                                                        key={colIndex}
                                                    >
                                                        {day && (
                                                            <div
                                                                className={
                                                                    styles.date
                                                                }
                                                            >
                                                                {day}
                                                            </div>
                                                        )}

                                                        {/* Пример события */}
                                                        {day === 10 && (
                                                            <div
                                                                className={`${styles.event} ${styles.blue}`}
                                                            >
                                                                Алексей Бирюков
                                                            </div>
                                                        )}
                                                        {day === 13 && (
                                                            <div
                                                                className={`${styles.event} ${styles.green}`}
                                                            >
                                                                Алексей Бирюков
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            },
                                        )}
                                    </div>
                                ),
                            )}
                    </div>
                </div>

                <div className={styles.sidebar}>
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

                    <button className={styles.materialBtn}>Словарь</button>
                </div>
            </div>
        </div>
    );
};
