import { clsx } from "clsx";
import styles from "../ProfileSettings.module.css";

const userData = {}
interface ButtonChangeProps {
    className?: string;
}

const ButtonChange: React.FC<ButtonChangeProps> = ({ className }) => {
    return (
        <button className={clsx(styles.ButtonChange, className)}>
            Редактировать
            <img src="./src/assets/icons/PencilChanges.png" alt="icon" />
        </button>
    );
};


export default ButtonChange;
