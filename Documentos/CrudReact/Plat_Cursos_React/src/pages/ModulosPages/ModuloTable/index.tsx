import type { IModulo } from "../../../models/modulo.model";
import type { ICurso } from "../../../models/curso.model";

interface ModuloTableProps {
    modulos: IModulo[];
    cursos: ICurso[];
    onEdit: (modulo: IModulo) => void;
    onDelete: (id: string) => void;
    moduloEmEdicao: IModulo | null;
}

export const ModuloTable = ({ modulos, cursos, onEdit, onDelete, moduloEmEdicao }: ModuloTableProps) => {
    const desabilitado = !!moduloEmEdicao;
    const nomeCurso = (id: string) => cursos.find(c => c.id === id)?.titulo || id;

    return (
        <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
                <tr>
                    <th>Ordem</th>
                    <th>Título</th>
                    <th>Curso</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {modulos.map(m => (
                    <tr key={m.id}>
                        <td>{m.ordem}</td>
                        <td>{m.titulo}</td>
                        <td>{nomeCurso(m.idCurso)}</td>
                        <td>
                            <div className="d-flex gap-1">
                                <button className="btn btn-warning btn-sm" onClick={() => onEdit(m)} disabled={desabilitado}>
                                    <i className="bi bi-pencil-fill"></i>
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => onDelete(m.id || '')} disabled={desabilitado}>
                                    <i className="bi bi-trash-fill"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                {modulos.length === 0 && (
                    <tr><td colSpan={4} className="text-center text-muted">Nenhum módulo cadastrado.</td></tr>
                )}
            </tbody>
        </table>
    );
};
