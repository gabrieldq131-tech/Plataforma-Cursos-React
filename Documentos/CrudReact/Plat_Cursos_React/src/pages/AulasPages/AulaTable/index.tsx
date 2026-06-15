import type { IAula } from "../../../models/aula.model";
import type { IModulo } from "../../../models/modulo.model";

interface AulaTableProps {
    aulas: IAula[];
    modulos: IModulo[];
    onEdit: (aula: IAula) => void;
    onDelete: (id: string) => void;
    aulaEmEdicao: IAula | null;
}

export const AulaTable = ({ aulas, modulos, onEdit, onDelete, aulaEmEdicao }: AulaTableProps) => {
    const desabilitado = !!aulaEmEdicao;
    const nomeModulo = (id: string) => modulos.find(m => m.id === id)?.titulo || id;

    return (
        <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
                <tr>
                    <th>Ordem</th>
                    <th>Título</th>
                    <th>Módulo</th>
                    <th>Tipo</th>
                    <th>Duração</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {aulas.map(a => (
                    <tr key={a.id}>
                        <td>{a.ordem}</td>
                        <td>{a.titulo}</td>
                        <td>{nomeModulo(a.idModulo)}</td>
                        <td><span className="badge bg-info text-dark">{a.tipoConteudo}</span></td>
                        <td>{a.duracaoMinutos} min</td>
                        <td>
                            <div className="d-flex gap-1">
                                <button className="btn btn-warning btn-sm" onClick={() => onEdit(a)} disabled={desabilitado}>
                                    <i className="bi bi-pencil-fill"></i>
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => onDelete(a.id || '')} disabled={desabilitado}>
                                    <i className="bi bi-trash-fill"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                {aulas.length === 0 && (
                    <tr><td colSpan={6} className="text-center text-muted">Nenhuma aula cadastrada.</td></tr>
                )}
            </tbody>
        </table>
    );
};
