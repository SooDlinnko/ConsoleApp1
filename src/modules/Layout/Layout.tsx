import { Outlet } from "react-router-dom";
import { Header } from "../Header/Header";
import { Sidebar } from "../Sidebar/Sidebar";

export const Layout = () => {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                height: "100vh",
            }}
        >
            <Header />
            <div style={{ display: "flex", flex: 1 }}>
                <Sidebar />
                <div style={{ flex: 1 }}>
                    <Outlet />
                </div>
            </div>
        </div>
    );
};
