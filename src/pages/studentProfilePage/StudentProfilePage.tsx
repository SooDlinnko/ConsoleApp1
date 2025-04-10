import React from "react";
import StudentProfileCard from "./components/StudentProfileCard";
import ProfileMenu from "./components/profileMenu/ProfileMenu";
import "./StudentProfilePage.css";

const StudentProfilePage: React.FC = () => {
    return (
        <div className="page">
            <main className="content">
                {/* <div className="student-profile-card"> */}
                <StudentProfileCard
                    name="Вася Васьков"
                    gender="Женский"
                    age="15 лет"
                    email="Pochta@mail.ru"
                    phone="+7 952 999 99 99"
                    level="A2"
                    photoUrl="src/assets/images/add-photo.svg"
                />
                {/* </div> */}
                <ProfileMenu />
            </main>
        </div>
    );
};

export default StudentProfilePage;
