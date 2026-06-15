import type { ICategoria } from "../../../models/categoria.model";

interface CategoriaTableProps {
    categorias: ICategoria[];
    onEdit: (categoria: ICategoria) => void;
    onDelete: (id: string) => void;
    categoriaEmEdicao: ICategoria | null;
}

export const CategoriaTable = ({ categorias, onEdit, onDelete, categoriaEmEdicao }: CategoriaTableProps) => {
    const desabilitado = !!categoriaEmEdicao;

    return (
        <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
                <tr>
                    <th>#</th>
                    <th>Nome</th>
                    <th>Descrição</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {categorias.map((c, i) => (
                    <tr key={c.id}>
                        <td>{i + 1}</td>
                        <td>{c.nome}</td>
                        <td>{c.descricao}</td>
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
                {categorias.length === 0 && (
                    <tr><td colSpan={4} className="text-center text-muted">Nenhuma categoria cadastrada.</td></tr>
                )}
            </tbody>
        </table>
    );
};
