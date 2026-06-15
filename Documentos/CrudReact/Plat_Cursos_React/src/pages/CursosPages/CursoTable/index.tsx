import type { ICurso } from "../../../models/curso.model";
import type { ICategoria } from "../../../models/categoria.model";
import type { IUsuario } from "../../../models/usuario.model";

interface CursoTableProps {
    cursos: ICurso[];
    categorias: ICategoria[];
    instrutores: IUsuario[];
    onEdit: (curso: ICurso) => void;
    onDelete: (id: string) => void;
    cursoEmEdicao: ICurso | null;
}

export const CursoTable = ({ cursos, categorias, instrutores, onEdit, onDelete, cursoEmEdicao }: CursoTableProps) => {
    const desabilitado = !!cursoEmEdicao;
    const nomeCategoria = (id: string) => categorias.find(c => c.id === id)?.nome || id;
    const nomeInstrutor = (id: string) => instrutores.find(u => u.id === id)?.nome || id;

    return (
        <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
                <tr>
                    <th>#</th>
                    <th>Título</th>
                    <th>Categoria</th>
                    <th>Instrutor</th>
                    <th>Nível</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {cursos.map((c, i) => (
                    <tr key={c.id}>
                        <td>{i + 1}</td>
                        <td>{c.titulo}</td>
                        <td>{nomeCategoria(c.idCategoria)}</td>
                        <td>{nomeInstrutor(c.idInstrutor)}</td>
                        <td><span className="badge bg-secondary">{c.nivel}</span></td>
                        <td>
                            <div className="d-flex gap-1">
                                <button className="btn btn-warning btn-sm" onClick={() => onEdit(c)} disabled={desabilitado}>
                                    <i className="bi bi-pencil-fill"></i>
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => onDelete(c.id || '')} disabled={desabilitado}>
                                    <i className="bi bi-trash-fill"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                {cursos.length === 0 && (
                    <tr><td colSpan={6} className="text-center text-muted">Nenhum curso cadastrado.</td></tr>
                )}
            </tbody>
        </table>
    );
};
