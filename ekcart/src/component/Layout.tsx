
import { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const SideBar = () => {

    const navigate = useNavigate();

    const urls = [
        {
            path: "/view-product",
            text: "View Products",
            icon: "bi bi-eye"
        },
        {
            path: "/create-product",
            text: "Create Product",
            icon: "bi bi-plus-circle"
        },
        {
            path: "/pagination",
            text: "Pagination",
            icon: "bi bi-grid"
        }
    ];

    const handleLogOut = () => {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
    };

    return (
        <div className="sidebar-content">

            {/* Logo */}
            <div className="brand-section">
                <div className="brand-icon">
                    <i className="bi bi-layers"></i>
                </div>

                <div>
                    <h4>ProAdmin</h4>
                    <span>MANAGEMENT PANEL</span>
                </div>
            </div>

            {/* Menu */}
            <div className="menu-section">
                <p className="menu-heading">MAIN MENU</p>

                {urls.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? "active" : ""}`
                        }
                    >
                        <i className={item.icon}></i>
                        <span>{item.text}</span>
                        <i className="bi bi-chevron-right menu-arrow"></i>
                    </NavLink>
                ))}
            </div>

            {/* Bottom */}
            <div className="sidebar-bottom">

                <div className="admin-profile">
                    <div className="admin-avatar">
                        <i className="bi bi-person-fill"></i>
                    </div>

                    <div>
                        <h6>Administrator</h6>
                        <span>Super Admin</span>
                    </div>
                </div>

                <button onClick={handleLogOut} className="logout-btn">
                    <i className="bi bi-box-arrow-right"></i>
                    <span>Logout</span>
                </button>

            </div>

        </div>
    );
};


const Layout = ({ children }: any) => {

    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login", { replace: true });
        }
    }, [navigate]);

    return (
        <div className="admin-layout">

            <aside className="admin-sidebar">
                <SideBar />
            </aside>

            <main className="admin-main">
                <header className="top-header">
                    <div>
                        <h5>Admin Dashboard</h5>
                        <p>Manage your products and records</p>
                    </div>

                    <div className="header-right">
                        <div className="online-status"></div>
                        <span>System Online</span>
                        <i className="bi bi-bell header-bell"></i>
                    </div>
                </header>

                <div className="main-content">
                    {children}
                </div>
            </main>

        </div>
    );
};

export default Layout;
