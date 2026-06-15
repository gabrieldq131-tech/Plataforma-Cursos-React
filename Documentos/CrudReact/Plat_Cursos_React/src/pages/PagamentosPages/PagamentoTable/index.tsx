import type { IPagamento } from "../../../models/pagamento.model";
import type { IAssinatura } from "../../../models/assinatura.model";

interface PagamentoTableProps {
    pagamentos: IPagamento[];
    assinaturas: IAssinatura[];
    onEdit: (pagamento: IPagamento) => void;
    onDelete: (id: string) => void;
    pagamentoEmEdicao: IPagamento | null;
}

export const PagamentoTable = ({ pagamentos, assinaturas, onEdit, onDelete, pagamentoEmEdicao }: PagamentoTableProps) => {
    const desabilitado = !!pagamentoEmEdicao;
    const nomeAssinatura = (id: string) => {
        const a = assinaturas.find(a => a.id === id);
        return a ? `Assinatura #${a.id}` : id;
    };

    return (
        <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
                <tr>
                    <th>#</th>
                    <th>Assinatura</th>
                    <th>Valor</th>
                    <th>Método</th>
                    <th>Data</th>
                    <th>ID Transação</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {pagamentos.map((p, i) => (
                    <tr key={p.id}>
                        <td>{i + 1}</td>
                        <td>{nomeAssinatura(p.idAssinatura)}</td>
                        <td>R$ {Number(p.valorPago).toFixed(2)}</td>
                        <td>{p.metodoPagamento}</td>
                        <td>{p.dataPagamento}</td>
                        <td><code>{p.idTransacaoGateway}</code></td>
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
                {pagamentos.length === 0 && (
                    <tr><td colSpan={7} className="text-center text-muted">Nenhum pagamento cadastrado.</td></tr>
                )}
            </tbody>
        </table>
    );
};
