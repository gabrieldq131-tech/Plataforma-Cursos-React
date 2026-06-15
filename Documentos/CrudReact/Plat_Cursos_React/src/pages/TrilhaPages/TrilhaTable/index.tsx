import type { ITrilha } from "../../../models/trilha.model";
import type { ICategoria } from "../../../models/categoria.model";

interface TrilhaTableProps {
    trilhas: ITrilha[];
    categorias: ICategoria[];
    onEdit: (trilha: ITrilha) => void;
    onDelete: (id: string) => void;
    trilhaEmEdicao: ITrilha | null;
}

export const TrilhaTable = ({ trilhas, categorias, onEdit, onDelete, trilhaEmEdicao }: TrilhaTableProps) => {
    const desabilitado = !!trilhaEmEdicao;
    const nomeCategoria = (id: string) => categorias.find(c => c.id === id)?.nome || id;

    return (
        <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
                <tr>
                    <th>#</th>
                    <th>Título</th>
                    <th>Categoria</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {trilhas.map((trilha, index) => (
                    <tr key={trilha.id}>
                        <td>{index + 1}</td>
                        <td>{trilha.titulo}</td>
                        <td>{nomeCategoria(trilha.idCategoria)}</td>
                        <td>
                            <div className="d-flex gap-1">
                                <button className="btn btn-warning btn-sm" onClick={() => onEdit(trilha)} disabled={desabilitado}>
                                    <i className="bi bi-pencil-fill"></i>
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => onDelete(trilha.id || '')} disabled={desabilitado}>
                                    <i className="bi bi-trash-fill"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                {trilhas.length === 0 && (
                    <tr><td colSpan={4} className="text-center text-muted">Nenhuma trilha cadastrada.</td></tr>
                )}
            </tbody>
        </table>
    );
};
