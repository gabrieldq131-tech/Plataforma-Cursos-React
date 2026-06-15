import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import type { ICurso } from "../../models/curso.model";
import type { ICategoria } from "../../models/categoria.model";
import type { IUsuario } from "../../models/usuario.model";
import { cursosService } from "../../services/curso.service";
import { categoriasService } from "../../services/categoria.service";
import { usuariosService } from "../../services/usuario.service";
import { matriculasService } from "../../services/matricula.service";

const CORES = ['primary', 'success', 'info', 'warning', 'danger'];
const EMOJIS = ['💻', '📊', '🎨', '📱', '💼'];

export const HomePages = () => {
    const [cursos, setCursos] = useState<ICurso[]>([]);
    const [categorias, setCategorias] = useState<ICategoria[]>([]);
    const [instrutores, setInstrutores] = useState<IUsuario[]>([]);
    const [totalMatriculas, setTotalMatriculas] = useState(0);

    useEffect(() => {
        cursosService.findAll().then(setCursos).catch(console.error);
        categoriasService.findAll().then(setCategorias).catch(console.error);
        usuariosService.findAll().then(setInstrutores).catch(console.error);
        matriculasService.findAll().then(m => setTotalMatriculas(m.length)).catch(console.error);
    }, []);

    const nomeCategoria = (id: string) => categorias.find(c => c.id === id)?.nome ?? '';
    const nomeInstrutor = (id: string) => instrutores.find(u => u.id === id)?.nome ?? '';
    const cor = (i: number) => CORES[i % CORES.length];

    const nivelBadge = (nivel: string) => {
        if (nivel === 'Iniciante') return 'success';
        if (nivel === 'Intermediário') return 'warning';
        return 'danger';
    };

    return (
        <>
            {/* HERO */}
            <div className="text-white py-5" style={{ background: 'linear-gradient(135deg, #0d6efd 0%, #0dcaf0 100%)' }}>
                <div className="container text-center py-3">
                    <i className="bi bi-mortarboard-fill display-3 mb-3 d-block"></i>
                    <h1 className="display-5 fw-bold mb-3">Aprenda com os Melhores</h1>
                    <p className="lead mb-4">
                        Cursos online de qualidade para você evoluir na carreira e conquistar seus objetivos.
                    </p>
                </div>
            </div>

            {/* STATS */}
            <div className="bg-dark text-white py-3">
                <div className="container">
                    <div className="row text-center g-3">
                        <div className="col-6 col-md-3">
                            <div className="fs-3 fw-bold text-primary">{cursos.length}</div>
                            <small className="text-white-50">Cursos</small>
                        </div>
                        <div className="col-6 col-md-3">
                            <div className="fs-3 fw-bold text-success">{categorias.length}</div>
                            <small className="text-white-50">Categorias</small>
                        </div>
                        <div className="col-6 col-md-3">
                            <div className="fs-3 fw-bold text-warning">{instrutores.length}</div>
                            <small className="text-white-50">Instrutores</small>
                        </div>
                        <div className="col-6 col-md-3">
                            <div className="fs-3 fw-bold text-info">{totalMatriculas}</div>
                            <small className="text-white-50">Matrículas</small>
                        </div>
                    </div>
                </div>
            </div>

            {/* CURSOS */}
            <div className="container my-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="fw-bold mb-0">Cursos em Destaque</h2>
                    <NavLink to="/cursos" className="btn btn-outline-primary btn-sm">
                        Ver todos <i className="bi bi-arrow-right ms-1"></i>
                    </NavLink>
                </div>

                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                    {cursos.map((curso, i) => (
                        <div className="col" key={curso.id}>
                            <div className="card h-100 shadow-sm border-0">
                                <div className={`card-header bg-${cor(i)} text-white p-4`}>
                                    <h5 className="card-title mb-1">{curso.titulo}</h5>
                                    <small className="opacity-75">
                                        <i className="bi bi-person me-1"></i>{nomeInstrutor(curso.idInstrutor)}
                                    </small>
                                </div>
                                <div className="card-body">
                                    <p className="text-muted small mb-3">{curso.descricao}</p>
                                    <div className="d-flex gap-2 flex-wrap">
                                        <span className={`badge bg-${nivelBadge(curso.nivel)}`}>{curso.nivel}</span>
                                        <span className="badge bg-light text-dark border">
                                            <i className="bi bi-tag me-1"></i>{nomeCategoria(curso.idCategoria)}
                                        </span>
                                    </div>
                                </div>
                                <div className="card-footer bg-white border-top d-flex justify-content-between text-muted small">
                                    <span><i className="bi bi-play-circle me-1"></i>{curso.totalAulas} aulas</span>
                                    <span><i className="bi bi-clock me-1"></i>{curso.totalHoras}h</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* CATEGORIAS */}
            <div className="bg-light py-5">
                <div className="container">
                    <h2 className="fw-bold text-center mb-4">Explore por Categoria</h2>
                    <div className="row row-cols-2 row-cols-md-5 g-3">
                        {categorias.map((cat, i) => (
                            <div className="col" key={cat.id}>
                                <div className={`card border-0 text-center p-3 bg-${cor(i)} text-white h-100`}>
                                    <div className="fs-2 mb-1">{EMOJIS[i] ?? '📚'}</div>
                                    <div className="fw-semibold small">{cat.nome}</div>
                                    <small className="opacity-75 mt-1">
                                        {cursos.filter(c => c.idCategoria === cat.id).length} curso(s)
                                    </small>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* FOOTER */}
            <footer className="bg-dark text-white-50 text-center py-4">
                <small>© 2025 SG Cursos — Plataforma de Cursos Online</small>
            </footer>
        </>
    );
};
