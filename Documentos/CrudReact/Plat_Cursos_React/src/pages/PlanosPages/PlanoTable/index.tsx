import type { IPlano } from "../../../models/plano.model";

interface PlanoTableProps {
    planos: IPlano[];
    onEdit: (plano: IPlano) => void;
    onDelete: (id: string) => void;
    planoEmEdicao: IPlano | null;
}

export const PlanoTable = ({ planos, onEdit, onDelete, planoEmEdicao }: PlanoTableProps) => {
    const desabilitado = !!planoEmEdicao;

    return (
        <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
                <tr>
                    <th>#</th>
                    <th>Nome</th>
                    <th>Preço</th>
                    <th>Duração</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {planos.map((p, i) => (
                    <tr key={p.id}>
                        <td>{i + 1}</td>
                        <td>{p.nome}</td>
                        <td>R$ {Number(p.preco).toFixed(2)}</td>
                        <td>{p.duracaoMeses} {p.duracaoMeses === 1 ? 'mês' : 'meses'}</td>
                        <td>
                            <div className="d-flex gap-1">
                                <button className="btn btn-warning btn-sm" onClick={() => onEdit(p)} disabled={desabilitado}>
                                    <i className="bi bi-pencil-fill"></i>
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => onDelete(p.id || '')} disabled={desabilitado}>
                                    <i className="bi bi-trash-fill"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                {planos.length === 0 && (
                    <tr><td colSpan={5} className="text-center text-muted">Nenhum plano cadastrado.</td></tr>
                )}
            </tbody>
        </table>
    );
};
