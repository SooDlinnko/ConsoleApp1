import React from "react";
import StudentProfileCard from "./components/StudentProfileCard";
import ProfileMenu from "./components/profileMenu/ProfileMenu";
import "./StudentProfilePage.css";

const StudentProfilePage: React.FC = () => {
    return (
        <div className="page" style={{ position: "relative" }}>
            <main className="content">
                <StudentProfileCard
                    name="Вася Васьков"
                    gender="Женский"
                    age="15 лет"
                    email="Pochta@mail.ru"
                    phone="+7 952 999 99 99"
                    level="A2"
                    photoUrl="src/assets/images/add-photo.svg"
                />
                <ProfileMenu />
            </main>
            <div
                style={{
                    width: "300px",
                    position: "absolute",
                    top: 70,
                    left: 1217,
                    fontSize: 30,
                    fontWeight: 300,
                    color: "000",
                }}
            >
                Статистика
                <img
                    src="src\assets\images\image-student-statistics.svg"
                    alt="статистика"
                    style={{ marginTop: "10px" }}
                />
            </div>
            <div
                style={{
                    width: "300px",
                    position: "absolute",
                    top: 377,
                    left: 1217,
                    fontSize: 30,
                    fontWeight: 300,
                    color: "000",
                }}
            >
                Занятия
                <img
                    src="src\assets\images\image-helded-classes.svg"
                    alt="посещения"
                />
            </div>
            <div
                style={{
                    width: "300px",
                    position: "absolute",
                    top: 499,
                    left: 1217,
                    fontSize: 24,
                    fontWeight: 300,
                    color: "#000",
                }}
            >
                Дата ближайшего занятия:
                <br />
                02.02.2025 16:05
            </div>
        </div>
    );
};

export default StudentProfilePage;
