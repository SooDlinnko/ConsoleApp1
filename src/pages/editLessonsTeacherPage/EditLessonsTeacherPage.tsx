import React, { useState } from "react";
import LessonCard from "../editLessonsTeacherPage/components/LessonCard";
import SearchInput from "../../shared/ui-kit/components/Input/SearchInput";
import bookPhoto from "../../assets/images/image-book-lesson1.png";
import photo1 from "../../assets/images/image-orange-circle.png";
import photo2 from "../../assets/images/image-blue-circle.png";
import photo3 from "../../assets/images/image-orange-circle.png";
import styles from "./EditLessonsTeacherPage.module.css";
import SearchIcon from "../../assets/icons/icon-search2.svg";
import { Button } from "../../shared/ui-kit/components/Button/Button";

const EditLessonsTeacherPage: React.FC = () => {
    const [searchValue, setSearchValue] = useState("");

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value);
    };

    const lessons = [
        {
            id: 1,
            imageUrl: bookPhoto,
            title: "Grammar Basics",
            level: "B1",
            tasksCount: 8,
            students: [
                { id: 1, photoUrl: photo1, fullName: "Батурина Екатерина" },
                { id: 2, photoUrl: photo2, fullName: "Иванов Иван" },
                { id: 3, photoUrl: photo3, fullName: "Васьков Вася" },
                { id: 4, photoUrl: photo3, fullName: "Петров Иван" },
            ],
        },
        {
            id: 2,
            imageUrl: "",
            title: "Grammar Basics",
            level: "B1",
            tasksCount: 8,
            students: [
                { id: 1, photoUrl: photo1, fullName: "Батурина Екатерина" },
                { id: 2, photoUrl: photo2, fullName: "Иванов Иван" },
                { id: 3, photoUrl: photo3, fullName: "Васьков Вася" },
                { id: 4, photoUrl: photo3, fullName: "Петров Иван" },
            ],
        },
        {
            id: 3,
            imageUrl: bookPhoto,
            title: "Grammar Basics",
            level: "B1",
            tasksCount: 8,
            students: [
                { id: 1, photoUrl: photo1, fullName: "Батурина Екатерина" },
                { id: 2, photoUrl: photo2, fullName: "Иванов Иван" },
                { id: 3, photoUrl: photo3, fullName: "Васьков Вася" },
                { id: 4, photoUrl: photo3, fullName: "Петров Иван" },
            ],
        },
        {
            id: 4,
            imageUrl: bookPhoto,
            title: "Grammar Basics",
            level: "B1",
            tasksCount: 8,
            students: [
                { id: 1, photoUrl: photo1, fullName: "Батурина Екатерина" },
                { id: 2, photoUrl: photo2, fullName: "Иванов Иван" },
            ],
        },
        {
            id: 5,
            imageUrl: bookPhoto,
            title: "Grammar Basics",
            level: "B1",
            tasksCount: 8,
            students: [
                { id: 1, photoUrl: photo1, fullName: "Батурина Екатерина" },
                { id: 2, photoUrl: photo2, fullName: "Иванов Иван" },
                { id: 3, photoUrl: photo3, fullName: "Васьков Вася" },
                { id: 4, photoUrl: photo3, fullName: "Петров Иван" },
            ],
        },
        {
            id: 6,
            imageUrl: bookPhoto,
            title: "Grammar Basics",
            level: "B1",
            tasksCount: 8,
            students: [
                { id: 1, photoUrl: photo1, fullName: "Батурина Екатерина" },
                { id: 2, photoUrl: photo2, fullName: "Иванов Иван" },
                { id: 3, photoUrl: photo3, fullName: "Васьков Вася" },
                { id: 4, photoUrl: photo3, fullName: "Петров Иван" },
            ],
        },
        {
            id: 7,
            imageUrl: "",
            title: "Grammar Basics",
            level: "B1",
            tasksCount: 8,
            students: [
                { id: 1, photoUrl: photo1, fullName: "Батурина Екатерина" },
                { id: 2, photoUrl: photo2, fullName: "Иванов Иван" },
                { id: 3, photoUrl: photo3, fullName: "Васьков Вася" },
                { id: 4, photoUrl: photo3, fullName: "Петров Иван" },
            ],
        },
        {
            id: 8,
            imageUrl: bookPhoto,
            title: "Grammar Basics",
            level: "B1",
            tasksCount: 8,
            students: [
                { id: 1, photoUrl: photo1, fullName: "Батурина Екатерина" },
                { id: 2, photoUrl: photo2, fullName: "Иванов Иван" },
                { id: 3, photoUrl: photo3, fullName: "Васьков Вася" },
                { id: 4, photoUrl: photo3, fullName: "Петров Иван" },
            ],
        },
        {
            id: 9,
            imageUrl: bookPhoto,
            title: "Grammar Basics",
            level: "B1",
            tasksCount: 8,
            students: [
                { id: 1, photoUrl: photo1, fullName: "Батурина Екатерина" },
                { id: 2, photoUrl: photo2, fullName: "Иванов Иван" },
                { id: 3, photoUrl: photo3, fullName: "Васьков Вася" },
                { id: 4, photoUrl: photo3, fullName: "Петров Иван" },
            ],
        },
        {
            id: 10,
            imageUrl: "",
            title: "Grammar Basics",
            level: "B1",
            tasksCount: 8,
            students: [
                { id: 1, photoUrl: photo1, fullName: "Батурина Екатерина" },
                { id: 2, photoUrl: photo2, fullName: "Иванов Иван" },
                { id: 3, photoUrl: photo3, fullName: "Васьков Вася" },
                { id: 4, photoUrl: photo3, fullName: "Петров Иван" },
            ],
        },
        {
            id: 11,
            imageUrl: bookPhoto,
            title: "Grammar Basics",
            level: "B1",
            tasksCount: 8,
            students: [
                { id: 1, photoUrl: photo1, fullName: "Батурина Екатерина" },
                { id: 2, photoUrl: photo2, fullName: "Иванов Иван" },
                { id: 3, photoUrl: photo3, fullName: "Васьков Вася" },
                { id: 4, photoUrl: photo3, fullName: "Петров Иван" },
            ],
        },
    ];

    return (
        <div className={styles.page}>
            {/* Топ-бар с элементами */}
            <div className={styles.topBar}>
                <div className={styles.searchInput}>
                    <div style={{ flex: 1, marginRight: "24px" }}>
                        <SearchInput
                            height="64px"
                            width="796px"
                            borderColor="#EAF3FF"
                            backgroundColor="#EAF3FF"
                            textStyle="title2"
                            icon={<img src={SearchIcon} alt="Поиск" />}
                            iconOffsetRight="23px"
                            placeholder="Найти студента"
                            value={searchValue}
                            onChange={handleSearchChange}
                        />
                    </div>
                </div>
                <button className={styles.highlightedButton}>Поиск</button>
                <Button
                    variant="outlinePrimary"
                    width="180px"
                    height="64px"
                    padding="16px"
                    fontSize="20px"
                    fontFamily="var(--title2)"
                    className={styles.selectInput}
                >
                    Студент
                </Button>
                <Button
                    variant="outlinePrimary"
                    width="180px"
                    height="64px"
                    padding="16px"
                    fontSize="20px"
                    fontFamily="var(--title2)"
                    className={styles.selectInput}
                >
                    Уровень
                </Button>
            </div>

            <button className={styles.createLessonButton}>Создать урок</button>

            <div className={styles.lessonCardsContainer}>
                {lessons.map((lesson) => (
                    <LessonCard
                        key={lesson.id}
                        imageUrl={lesson.imageUrl}
                        title={lesson.title}
                        level={lesson.level}
                        tasksCount={lesson.tasksCount}
                        students={lesson.students}
                    />
                ))}
            </div>
        </div>
    );
};

export default EditLessonsTeacherPage;
