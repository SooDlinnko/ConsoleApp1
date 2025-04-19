import styles from "./Sidebar.module.css";

export const Sidebar = () => {
    return (
        <div className={styles.sidebarWrapper}>
            <div className={styles.sidebar}>
                <button>
                    <img src="./src/assets/icon/calendar.png" alt="icon" />
                    <span>Расписание</span>
                </button>
                <button>
                    <img src="./src/assets/icon/students.png" alt="icon" />
                    <span>Студенты</span>
                </button>
                <button>
                    <img src="./src/assets/icon/books.png" alt="icon" />
                    <span>Задания</span>
                </button>
                <button>
                    <img src="./src/assets/icon/message.png" alt="icon" />
                    <span>Сообщения</span>
                </button>
                <button>
                    <img src="./src/assets/icon/setting.png" alt="icon" />
                    <span>Настройки</span>
                </button>
                <p>© 2025 PutUp</p>
            </div>
        </div>
    );
};
