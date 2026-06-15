import type { IAssinatura } from "../../../models/assinatura.model";
import type { IUsuario } from "../../../models/usuario.model";
import type { IPlano } from "../../../models/plano.model";

interface AssinaturaTableProps {
    assinaturas: IAssinatura[];
    usuarios: IUsuario[];
    planos: IPlano[];
    onEdit: (assinatura: IAssinatura) => void;
    onDelete: (id: string) => void;
    assinaturaEmEdicao: IAssinatura | null;
}

export const AssinaturaTable = ({ assinaturas, usuarios, planos, onEdit, onDelete, assinaturaEmEdicao }: AssinaturaTableProps) => {
    const desabilitado = !!assinaturaEmEdicao;
    const nomeUsuario = (id: string) => usuarios.find(u => u.id === id)?.nome || id;
    const nomePlano = (id: string) => planos.find(p => p.id === id)?.nome || id;

    return (
        <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
                <tr>
                    <th>#</th>
                    <th>Usuário</th>
                    <th>Plano</th>
                    <th>Início</th>
                    <th>Fim</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {assinaturas.map((a, i) => (
                    <tr key={a.id}>
                        <td>{i + 1}</td>
                        <td>{nomeUsuario(a.idUsuario)}</td>
                        <td>{nomePlano(a.idPlano)}</td>
                        <td>{a.dataInicio}</td>
                        <td>{a.dataFim}</td>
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
                {assinaturas.length === 0 && (
                    <tr><td colSpan={6} className="text-center text-muted">Nenhuma assinatura cadastrada.</td></tr>
                )}
            </tbody>
        </table>
    );
};
