import { useEffect, useState } from "react";
import type { ICurso } from "../../models/curso.model";
import { cursoSchema } from "../../models/curso.model";
import { cursosService } from "../../services/curso.service";
import { categoriasService } from "../../services/categoria.service";
import { usuariosService } from "../../services/usuario.service";
import type { ICategoria } from "../../models/categoria.model";
import type { IUsuario } from "../../models/usuario.model";
import { CursoForm } from "./CursoForm";
import { CursoTable } from "./CursoTable";

const CORES = ['primary', 'success', 'info', 'warning', 'danger'];

export const CursosPages = () => {
    const [curso, setCurso] = useState<ICurso | null>(null);
    const [lista, setLista] = useState<ICurso[]>([]);
    const [categorias, setCategorias] = useState<ICategoria[]>([]);
    const [instrutores, setInstrutores] = useState<IUsuario[]>([]);
    const [filtroCat, setFiltroCat] = useState('');
    const [modoAdmin, setModoAdmin] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [keyReiniciar, setKeyReiniciar] = useState(0);

    useEffect(() => {
        cursosService.findAll().then(setLista).catch(console.error);
        categoriasService.findAll().then(setCategorias).catch(console.error);
        usuariosService.findAll().then(setInstrutores).catch(console.error);
    }, []);

    const limpar = () => { setCurso(null); setErrors({}); setKeyReiniciar(prev => prev + 1); };

    const validar = (dados: ICurso): ICurso | null => {
        setErrors({});
        const result = cursoSchema.safeParse(dados);
        if (!result.success) {
            const erros: Record<string, string> = {};
            result.error.issues.forEach(err => { if (err.path[0]) erros[err.path[0] as string] = err.message; });
            setErrors(erros);
            return null;
        }
        return result.data as ICurso;
    };

    const handleSave = async (dados: ICurso) => {
        const validado = validar(dados);
        if (!validado) return;
        try {
            if (validado.id) {
                const atualizado = await cursosService.update(validado.id, validado);
                setLista(prev => prev.map(c => c.id === validado.id ? atualizado : c));
            } else {
                const novo = await cursosService.create(validado);
                setLista(prev => [...prev, novo]);
            }
            limpar();
        } catch (error) { console.error(error); }
    };

    const handleDelete = async (id: string) => {
        try {
            await cursosService.delete(id);
            setLista(prev => prev.filter(c => c.id !== id));
        } catch (error) { console.error(error); }
    };

    const nomeCategoria = (id: string) => categorias.find(c => c.id === id)?.nome ?? '';
    const nomeInstrutor = (id: string) => instrutores.find(u => u.id === id)?.nome ?? '';
    const cor = (i: number) => CORES[i % CORES.length];
    const nivelBadge = (nivel: string) => nivel === 'Iniciante' ? 'success' : nivel === 'Intermediário' ? 'warning' : 'danger';

    const cursosFiltrados = filtroCat ? lista.filter(c => c.idCategoria === filtroCat) : lista;

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                <h4 className="fw-bold mb-0">Cursos</h4>
                <button
                    className={`btn btn-sm ${modoAdmin ? 'btn-secondary' : 'btn-outline-secondary'}`}
                    onClick={() => { setModoAdmin(!modoAdmin); limpar(); }}
                >
                    <i className={`bi ${modoAdmin ? 'bi-grid' : 'bi-gear'} me-1`}></i>
                    {modoAdmin ? 'Ver Catálogo' : 'Gerenciar Cursos'}
                </button>
            </div>

            {/* VITRINE DE CURSOS */}
            {!modoAdmin && (
                <>
                    <div className="mb-3">
                        <select className="form-select form-select-sm w-auto" value={filtroCat} onChange={e => setFiltroCat(e.target.value)}>
                            <option value="">Todas as categorias</option>
                            {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                        </select>
                    </div>
                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5">
                        {cursosFiltrados.map((c, i) => (
                            <div className="col" key={c.id}>
                                <div className="card h-100 shadow-sm border-0">
                                    <div className={`card-header bg-${cor(i)} text-white p-4`}>
                                        <h5 className="mb-1">{c.titulo}</h5>
                                        <small className="opacity-75">
                                            <i className="bi bi-person me-1"></i>{nomeInstrutor(c.idInstrutor)}
                                        </small>
                                    </div>
                                    <div className="card-body">
                                        <p className="text-muted small mb-3">{c.descricao}</p>
                                        <div className="d-flex gap-2 flex-wrap">
                                            <span className={`badge bg-${nivelBadge(c.nivel)}`}>{c.nivel}</span>
                                            <span className="badge bg-light text-dark border">
                                                <i className="bi bi-tag me-1"></i>{nomeCategoria(c.idCategoria)}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="card-footer bg-white border-top d-flex justify-content-between text-muted small">
                                        <span><i className="bi bi-play-circle me-1"></i>{c.totalAulas} aulas</span>
                                        <span><i className="bi bi-clock me-1"></i>{c.totalHoras}h</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {cursosFiltrados.length === 0 && (
                            <div className="col-12 text-center text-muted py-5">
                                Nenhum curso encontrado.
                            </div>
                        )}
                    </div>
                </>
            )}

            {/* ADMIN CRUD */}
            {modoAdmin && (
                <div className="row">
                    <div className="col-12 col-md-4">
                        <CursoForm
                            key={curso ? curso.id : `new-${keyReiniciar}`}
                            curso={curso}
                            categorias={categorias}
                            instrutores={instrutores}
                            onSave={handleSave}
                            onCancel={limpar}
                            errors={errors}
                        />
                    </div>
                    <div className="col-12 col-md-8 mt-3 mt-md-0">
                        <CursoTable
                            cursos={lista}
                            categorias={categorias}
                            instrutores={instrutores}
                            onEdit={c => { setCurso(c); setErrors({}); }}
                            onDelete={handleDelete}
                            cursoEmEdicao={curso}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};
