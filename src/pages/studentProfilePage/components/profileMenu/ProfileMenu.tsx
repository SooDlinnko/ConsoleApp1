import React, { useState } from "react";
import styles from "./ProfileMenu.module.css";
import SearchInput from "../../../../shared/ui-kit/components/Input/SearchInput";
import SectionButton from "../../../../shared/ui-kit/components/SectionButton/SectionButton";
import SearchIcon from "../../../../assets/icons/icon-search-loupe.svg";
import ChevronDownIcon from "../../../../assets/icons/icon-chevron-down.svg";

const ProfileMenu = () => {
    const [selectedSection, setSelectedSection] = useState("Уроки");
    const [isExpanded, setIsExpanded] = useState(false);
    const [lessons, setLessons] = useState([
        { text: "Тема урока 1", date: "23.03.2025" },
        { text: "Тема урока 2", date: "24.03.2025" },
        { text: "Тема урока 3", date: "25.03.2025" },
        { text: "Тема урока 4", date: "26.03.2025" },
        { text: "Тема урока 5", date: "27.03.2025" },
    ]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isIconRotated, setIsIconRotated] = useState(false);

    const toggleExpand = () => {
        setIsExpanded(!isExpanded);
        setIsIconRotated(!isIconRotated);
    };

    const handleSectionClick = (section: string) => {
        setSelectedSection(section);
    };

    const visibleLessons = isExpanded ? lessons : lessons.slice(0, 3);

    return (
        <div>
            <div className={styles.buttons}>
                <SectionButton
                    label="Уроки"
                    isActive={selectedSection === "Уроки"}
                    onClick={() => handleSectionClick("Уроки")}
                />
                <SectionButton
                    label="Домашняя работа"
                    isActive={selectedSection === "Домашняя работа"}
                    onClick={() => handleSectionClick("Домашняя работа")}
                />
                <SectionButton
                    label="Словарь"
                    isActive={selectedSection === "Словарь"}
                    onClick={() => handleSectionClick("Словарь")}
                />
            </div>
            <div className={styles["profile-menu"]}>
                <div className={styles.searchContainer}>
                    <SearchInput
                        width="820px"
                        height="50px"
                        textStyle="body1"
                        icon={<img src={SearchIcon} alt="Поиск" />}
                        placeholder="Поиск"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div
                    className={styles.lessons}
                    style={{ maxHeight: isExpanded ? "650px" : "407px" }}
                >
                    {visibleLessons.map((lesson, index) => (
                        <div key={index} className={styles.lesson}>
                            <div className={styles.textBlock}>
                                {lesson.text}
                            </div>
                            <div className={styles.date}>{lesson.date}</div>
                        </div>
                    ))}
                </div>

                <div className={styles["expand-icon"]} onClick={toggleExpand}>
                    <img
                        src={ChevronDownIcon}
                        alt="Развернуть"
                        className={`${styles.expandIconImage} ${isIconRotated ? styles.rotated : ""}`}
                    />
                </div>
            </div>
        </div>
    );
};

export default ProfileMenu;
