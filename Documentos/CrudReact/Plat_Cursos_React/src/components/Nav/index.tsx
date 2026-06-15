import { NavLink } from "react-router-dom";

interface NavProps {
    onToggle: () => void;
}

export const Nav = ({ onToggle }: NavProps) => {
    const tabStyle = ({ isActive }: { isActive: boolean }) =>
        `nav-link px-2 py-1 small ${isActive ? 'text-dark fw-semibold border-bottom border-2 border-primary' : 'text-secondary'}`;

    return (
        <nav className="bg-white border-bottom px-3 pt-2 pb-0 shadow-sm">
            {/* Linha 1: hamburguer + brand */}
            <div className="d-flex align-items-center gap-2 mb-1">
                <button className="btn btn-link text-dark p-0" onClick={onToggle} title="Abrir/Fechar menu">
                    <i className="bi bi-list fs-5"></i>
                </button>
                <span className="fw-bold">SG Cursos</span>
            </div>

            {/* Linha 2: todas as abas */}
            <div className="d-flex flex-row flex-wrap gap-0">
                <NavLink className={tabStyle} to="/">Início</NavLink>
                <NavLink className={tabStyle} to="/categorias">Categorias</NavLink>
                <NavLink className={tabStyle} to="/trilhas">Trilhas</NavLink>
                <NavLink className={tabStyle} to="/cursos">Cursos</NavLink>
                <NavLink className={tabStyle} to="/modulos">Módulos</NavLink>
                <NavLink className={tabStyle} to="/aulas">Aulas</NavLink>
                <NavLink className={tabStyle} to="/usuarios">Usuários</NavLink>
                <NavLink className={tabStyle} to="/matriculas">Matrículas</NavLink>
                <NavLink className={tabStyle} to="/progresso">Progresso</NavLink>
                <NavLink className={tabStyle} to="/avaliacoes">Avaliações</NavLink>
                <NavLink className={tabStyle} to="/certificados">Certificados</NavLink>
                <NavLink className={tabStyle} to="/planos">Planos</NavLink>
                <NavLink className={tabStyle} to="/assinaturas">Assinaturas</NavLink>
                <NavLink className={tabStyle} to="/pagamentos">Pagamentos</NavLink>
            </div>
        </nav>
    );
};
