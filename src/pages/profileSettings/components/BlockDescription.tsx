import styles from "../ProfileSettings.module.css";
import ButtonChange from "./ButtonChange";
//Как вешать юа кит button
const BlockDescription = () => {
    return (
        <div className={styles.BlockDescription}>
            <div>
                <ButtonChange />
            </div>
            <p>Роль: преподаватель</p>
            <ButtonChange />
            <p>
                Репетитор по подготовке к IELTS с 7-летним опытом работы.
                Эксперт по обучению английскому произношению
            </p>

            <button>Сохранить</button>
        </div>
    );
};

export default BlockDescription;
