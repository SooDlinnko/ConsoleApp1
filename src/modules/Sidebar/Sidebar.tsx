import styles from "./Sidebar.module.css";

export const Sidebar = () => {
    return (
        <div className={styles.leftBar}>
            <button>
                <img src="./src/assets/icon/calendar.png" alt="icon" />
                Расписание
            </button>
            <button>
                <img src="./src/assets/icon/students.png" alt="icon" />
                Студенты
            </button>
            <button>
                <img src="./src/assets/icon/books.png" alt="icon" />
                Задания
            </button>
            <button>
                <img src="./src/assets/icon/message.png" alt="icon" />
                Сообщения
            </button>
            <button>
                <img src="./src/assets/icon/setting.png" alt="icon" />
                Настройки
            </button>
            <p>© 2025 PutUp</p>
        </div>
    );
};
