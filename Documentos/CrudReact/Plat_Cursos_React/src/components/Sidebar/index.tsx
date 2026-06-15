import { NavLink } from "react-router-dom";

interface SidebarProps {
    aberta: boolean;
}

export const Sidebar = ({ aberta }: SidebarProps) => {
    const linkStyle = ({ isActive }: { isActive: boolean }) =>
        `nav-link d-flex align-items-center gap-2 px-3 py-2 rounded mb-1 ${
            isActive ? 'bg-primary text-white' : 'text-white-50'
        }`;

    return (
        <div
            className="bg-dark text-white flex-shrink-0 d-flex flex-column p-3"
            style={{
                width: aberta ? '210px' : '0',
                minHeight: 'calc(100vh - 80px)',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                transition: 'width 0.25s ease',
            }}
        >
            <p className="text-white-50 text-uppercase small fw-bold mb-2 px-2">
                Menu
            </p>
            <nav className="nav flex-column">
                <NavLink className={linkStyle} to="/">
                    <i className="bi bi-house"></i> Início
                </NavLink>
                <NavLink className={linkStyle} to="/cursos">
                    <i className="bi bi-play-circle"></i> Cursos
                </NavLink>
            </nav>
        </div>
    );
};
