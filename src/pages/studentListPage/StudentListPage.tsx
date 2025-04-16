import React, { useState } from "react";
import StudentCard from "./components/StudentCard";
import styles from "./StudentListPage.module.css";
import { Button } from "../../shared/ui-kit/components/Button/Button";
import SearchInput from "../../shared/ui-kit/components/Input/SearchInput";
import SearchIcon from "../../assets/icons/icon-search-loupe.svg";
import Modal from "./components/Modal";

const students = [
    {
        id: 1,
        photo: "src/assets/images/student_photo.png",
        name: "Вася",
        surname: "Васьков",
        lessonsDone: 2,
        lessonsTotal: 5,
        subject: "Английский",
        level: "A2",
        nextLesson: "28.03.2025",
    },
    {
        id: 3,
        photo: "src/assets/images/student_photo.png",
        name: "Иван",
        surname: "Петров",
        lessonsDone: 4,
        lessonsTotal: 5,
        subject: "Английский",
        level: "B1",
        nextLesson: "29.03.2025",
    },
    {
        id: 4,
        photo: "src/assets/images/student_photo.png",
        name: "Иван",
        surname: "Петров",
        lessonsDone: 4,
        lessonsTotal: 5,
        subject: "Английский",
        level: "B1",
        nextLesson: "29.03.2025",
    },
    {
        id: 5,
        photo: "src/assets/images/student_photo.png",
        name: "Иван",
        surname: "Петров",
        lessonsDone: 4,
        lessonsTotal: 5,
        subject: "Английский",
        level: "B1",
        nextLesson: "29.03.2025",
    },
    {
        id: 6,
        photo: "src/assets/images/student_photo.png",
        name: "Иван",
        surname: "Петров",
        lessonsDone: 4,
        lessonsTotal: 5,
        subject: "Английский",
        level: "B1",
        nextLesson: "29.03.2025",
    },
    {
        id: 7,
        photo: "src/assets/images/student_photo.png",
        name: "Иван",
        surname: "Петров",
        lessonsDone: 4,
        lessonsTotal: 5,
        subject: "Английский",
        level: "B1",
        nextLesson: "29.03.2025",
    },
    {
        id: 8,
        photo: "src/assets/images/student_photo.png",
        name: "Иван",
        surname: "Петров",
        lessonsDone: 4,
        lessonsTotal: 5,
        subject: "Английский",
        level: "B1",
        nextLesson: "29.03.2025",
    },
    {
        id: 9,
        photo: "src/assets/images/student_photo.png",
        name: "Иван",
        surname: "Петров",
        lessonsDone: 4,
        lessonsTotal: 5,
        subject: "Английский",
        level: "B1",
        nextLesson: "29.03.2025",
    },
];

const StudentListPage: React.FC = () => {
    const [searchText, setSearchText] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(event.target.value);
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };
    return (
        <div className={styles.layout}>
            <aside className={styles.sidebar}></aside>

            <section className={styles.content}>
                <div className={styles.topBar}>
                    <div style={{ flex: 1, marginRight: "24px" }}>
                        <SearchInput
                            height="60px"
                            borderColor="#6d83f3"
                            textStyle="body1"
                            icon={<img src={SearchIcon} alt="Поиск" />}
                            iconOffsetRight="20px"
                            placeholder="Найти студента"
                            value={searchText}
                            onChange={handleSearchChange}
                        />
                    </div>
                    <Button
                        width="170px"
                        height="60px"
                        textClassName="title1"
                        onClick={handleOpenModal}
                    >
                        + Студент
                    </Button>
                </div>

                <div className={styles.cardContainer}>
                    {students.map((student) => (
                        <StudentCard key={student.id} {...student} />
                    ))}
                </div>
            </section>

            {/* Модальное окно */}
            <Modal isOpen={isModalOpen} onClose={handleCloseModal} />
        </div>
    );
};

export default StudentListPage;
