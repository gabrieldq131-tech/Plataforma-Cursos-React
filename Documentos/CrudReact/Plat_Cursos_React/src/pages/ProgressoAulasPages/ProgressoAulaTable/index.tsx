import type { IProgressoAula } from "../../../models/progresso_aula.model";
import type { IUsuario } from "../../../models/usuario.model";
import type { IAula } from "../../../models/aula.model";

interface Props {
    progressos: IProgressoAula[];
    usuarios: IUsuario[];
    aulas: IAula[];
    onEdit: (p: IProgressoAula) => void;
    onDelete: (id: string) => void;
    emEdicao: IProgressoAula | null;
}

export const ProgressoAulaTable = ({ progressos, usuarios, aulas, onEdit, onDelete, emEdicao }: Props) => {
    const desabilitado = !!emEdicao;
    const nomeUsuario = (id: string) => usuarios.find(u => u.id === id)?.nome || id;
    const nomeAula = (id: string) => aulas.find(a => a.id === id)?.titulo || id;

    return (
        <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
                <tr>
                    <th>#</th>
                    <th>Usuário</th>
                    <th>Aula</th>
                    <th>Status</th>
                    <th>Data Conclusão</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {progressos.map((p, i) => (
                    <tr key={p.id}>
                        <td>{i + 1}</td>
                        <td>{nomeUsuario(p.idUsuario)}</td>
                        <td>{nomeAula(p.idAula)}</td>
                        <td>
                            <span className={`badge ${p.status === 'Concluído' ? 'bg-success' : 'bg-warning text-dark'}`}>
                                {p.status}
                            </span>
                        </td>
                        <td>{p.dataConclusao}</td>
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
                {progressos.length === 0 && (
                    <tr><td colSpan={6} className="text-center text-muted">Nenhum progresso registrado.</td></tr>
                )}
            </tbody>
        </table>
    );
};
