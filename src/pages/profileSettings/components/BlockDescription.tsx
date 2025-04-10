import styles from "../ProfileSettings.module.css";
import ButtonChange from "./ButtonChange";
import {Button} from "../../../shared/ui-kit/components/Button/Button";
//Как вешать юа кит button
const BlockDescription = () => {
    return (
        <div className={styles.BlockDescription}>
            <div>
                <ButtonChange className={styles.backgroundWhite}/>
            </div>
            <p>Роль: преподаватель</p>
            <ButtonChange />
            <p>
                Репетитор по подготовке к IELTS с 7-летним опытом работы.
                Эксперт по обучению английскому произношению
            </p>

            <Button >Сохранить</Button>


        </div>
    );
};

export default BlockDescription;
