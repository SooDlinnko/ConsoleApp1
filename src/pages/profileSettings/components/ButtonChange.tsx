import styles from "../ProfileSettings.module.css";
const ButtonChange = () => {
    return (
        <button className={styles.ButtonChange}>
            Редактировать
            <img src="./src/assets/icons/PencilChanges.png" alt="icon" />
        </button>
    );
};

export default ButtonChange;
