import { Outlet } from "react-router-dom";
import { Header } from "../Header/Header";
import { Sidebar } from "../Sidebar/Sidebar";

export const Layout = () => {
    return (
        <div>
            <Header />
            <Sidebar />
            <div>
                <Outlet />
            </div>
        </div>
    );
};
